"""Install packaged apps into isolated profiles; exercise actual native WebKit with a test-only variant."""
import argparse
import json
import os
from pathlib import Path
import platform
import plistlib
import shutil
import subprocess
import tempfile
import time
import uuid

import build as b

RESULTS = b.ROOT / "test-results/apple"


def collect(origin, target, phase):
    report = origin/(phase+".json")
    limit = time.monotonic() + 45
    while not report.is_file() and time.monotonic() < limit:
        time.sleep(0.35)
    if not report.is_file():
        raise RuntimeError("Timed out waiting for "+str(report))
    record = json.loads(report.read_text())
    for path in origin.iterdir():
        if path.suffix in (".json",".png") and path.is_file():
            shutil.copyfile(path,target/path.name)
    print(target.name,phase,record,flush=True)
    assert record.get("core",{}).get("ok") is True and record["errors"] == [],record
    assert record["roundTrip"] > 0 and record["sizeLimit"] is True
    if phase == "restart" and target.name.startswith("macos"):
        assert record["keyboard"] == "67",record
    if phase == "fresh":
        for orientation in ("portrait","landscape"):
            dims=record[orientation]
            assert dims["inside"] is True and (dims["width"]>dims["height"]) == (orientation=="landscape"),dims


def increment(app):
    # Upgrade only the disposable test build number and re-sign locally.
    info = app / ("Contents/Info.plist" if (app/"Contents").exists() else "Info.plist")
    attrs = plistlib.loads(info.read_bytes())
    attrs["CFBundleVersion"] = str(int(attrs["CFBundleVersion"])+1)
    info.write_bytes(plistlib.dumps(attrs))
    b.local_sign(app)


def launch_mac(app, env, test=False, restart=False, cpu=None):
    args = [str(app/"Contents/MacOS/Calculator")]
    if cpu and cpu != platform.machine():
        args = ["arch","-"+cpu,*args]
    if test:
        args.append("--restart" if restart else "--fresh")
        b.run(*args,env=env,timeout=65)
    else:
        with subprocess.Popen(args,env=env) as proc:
            try:
                time.sleep(4)
                assert proc.poll() is None,proc.returncode
            finally:
                if proc.poll() is None:
                    proc.terminate()
                proc.wait(timeout=15)


def mac():
    cpu = os.getenv("FX_TEST_ARCH",platform.machine())
    if cpu not in ("arm64","x86_64"):
        raise ValueError("Unexpected architecture")
    target = RESULTS/("macos" if cpu == platform.machine() else "macos-"+cpu)
    target.mkdir(parents=True,exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="mac-",dir=b.BUILD) as temporary:
        tmp = Path(temporary)
        env = {**os.environ,"HOME":str(tmp),"CFFIXED_USER_HOME":str(tmp),"FX_TEST_DIR":str(tmp)}
        mount = tmp/"mount"
        mount.mkdir()
        installed = tmp/b.MACNAME
        b.run("hdiutil","attach","-nobrowse","-readonly","-mountpoint",mount,b.DMG)
        try:
            assert (mount/"Applications").is_symlink()
            b.run("ditto",mount/b.MACNAME,installed)
        finally:
            b.run("hdiutil","detach",mount)
        b.run("codesign","--verify","--strict",installed)
        b.verify_web(installed/"Contents/Resources/client-web")
        for arch in ("arm64","x86_64"):
            b.run("lipo","-verify_arch",arch,installed/"Contents/MacOS/Calculator")
        launch_mac(installed,env,cpu=cpu)
        shutil.rmtree(installed)
        print("PASS mounted, copied and launched offline DMG app, then removed temporary copy",flush=True)
        app = b.mac(b.BID+".test"+uuid.uuid4().hex,test_arch=cpu)
        for phase in ("fresh","restart"):
            if phase == "restart":
                increment(app)
            b.run("ditto",app,installed)
            launch_mac(installed,env,True,phase=="restart")
            collect(tmp,target,phase)
        shutil.rmtree(installed)
        assert not installed.exists()
    print("PASS macOS reinstall using incremented build, persistence and cleanup",flush=True)


def sim(*args, quiet=False):
    result = b.run("xcrun","simctl",*args,timeout=180,text=True,stdout=subprocess.PIPE)
    if not quiet and result.stdout.strip():
        print(result.stdout.strip(),flush=True)
    return result.stdout.strip()


def ios():
    if platform.machine() != "arm64":
        raise RuntimeError("Apple Silicon required for the bundled arm64 simulator target")
    test_id = b.BID+".test"+uuid.uuid4().hex
    model = os.getenv("FX_SIM_MODEL","com.apple.CoreSimulator.SimDeviceType.iPhone-18-Pro")
    runtime = os.getenv("FX_SIM_RUNTIME","com.apple.CoreSimulator.SimRuntime.iOS-27-0")
    target = RESULTS/("ipad" if "iPad" in model else "ios")
    target.mkdir(parents=True,exist_ok=True)
    sim_id = sim("create","CW temporary "+uuid.uuid4().hex[:8],model,runtime,quiet=True)
    assert str(uuid.UUID(sim_id)) == sim_id.lower()
    try:
        sim("boot",sim_id)
        app = b.ios(test_id=test_id)
        sim("bootstatus",sim_id,"-b",quiet=True)
        package = b.PACKAGES/(b.BASENAME+"iOS-simulator-v"+b.VERSION+".zip")
        with tempfile.TemporaryDirectory(prefix="ios-",dir=b.BUILD) as temporary:
            b.run("ditto","-x","-k",package,temporary)
            original = Path(temporary)/"Calculator.app"
            b.run("codesign","--verify","--strict",original)
            b.verify_web(original/"client-web")
            sim("install",sim_id,original)
            sim("launch",sim_id,b.BID)
            # On a newly provisioned simulator, the first WebKit process can
            # take several seconds to launch. Ignore empty launch-screen PNGs.
            release = target/"release.png"
            for _ in range(12):
                time.sleep(3)
                sim("io",sim_id,"screenshot",release)
                if release.stat().st_size > 250000:
                    break
            else:
                raise RuntimeError("No rendered calculator in simulator screenshot")
            sim("terminate",sim_id,b.BID)
            sim("uninstall",sim_id,b.BID)
        print("PASS simulator release install, launch, screenshot, terminate, uninstall",flush=True)
        for phase in ("fresh","restart"):
            if phase == "restart":
                increment(app)
            sim("install",sim_id,app)
            home = Path(sim("get_app_container",sim_id,test_id,"data",quiet=True))
            sim("launch",sim_id,test_id,"--"+phase)
            collect(home/"Documents",target,phase)
            sim("terminate",sim_id,test_id)
        sim("uninstall",sim_id,test_id)
        print("PASS iOS simulator update using incremented build and retained storage",flush=True)
    finally:
        try:
            sim("shutdown",sim_id)
        finally:
            sim("delete",sim_id)
        print("Removed disposable simulator",flush=True)


if __name__ == "__main__":
    cli=argparse.ArgumentParser()
    cli.add_argument("target",nargs="?",choices=["all","macos","ios"],default="all")
    what=cli.parse_args().target
    b.prepare()
    if what in ("all","macos"):
        mac()
    if what in ("all","ios"):
        ios()
