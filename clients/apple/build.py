"""Package the shared client assets. Never uses a development identity or network service."""
import argparse
import json
import os
from pathlib import Path
import plistlib
import platform
import shutil
import subprocess
import zipfile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
BUILD = ROOT / "build/apple"
WEB = ROOT / "build/client-web"
PACKAGES = ROOT / "packages"
VERSION = json.loads((ROOT / "package.json").read_text())["version"]
MAJOR, MINOR, PATCH = map(int, VERSION.split("."))
NUMBER = MAJOR*10000 + MINOR*100 + PATCH
BID = "org.offlinecalculator.fx991cw"
BASENAME = "fx-999CN-CW-II-"
MACNAME = "CW Calculator.app"
DMG = PACKAGES / (BASENAME + "macOS-universal-v" + VERSION + ".dmg")


def run(*argv, **options):
    return subprocess.run(list(map(str, argv)), check=True, cwd=ROOT, **options)


def prepare():
    if not (WEB/"index.html").is_file():
        raise SystemExit("Prepare build/client-web before building the Apple clients")
    for name in ("calculator.js", "data.js"):
        if (WEB/name).read_bytes() != (ROOT/name).read_bytes():
            raise SystemExit("Stale client resources: " + name)
    PACKAGES.mkdir(exist_ok=True)
    appicon = BUILD / "Assets.xcassets/AppIcon.appiconset"
    (BUILD/"Calculator.iconset").mkdir(parents=True,exist_ok=True)
    appicon.mkdir(parents=True,exist_ok=True)
    (BUILD/"Version.xcconfig").write_text(f"MARKETING_VERSION = {VERSION}\nCURRENT_PROJECT_VERSION = {NUMBER}\n")
    info = {"version":1,"author":"xcode"}
    (appicon.parent/"Contents.json").write_text(json.dumps({"info":info}))
    (appicon/"Contents.json").write_text(json.dumps({"info":info, "images":[
        {"idiom":"universal","platform":"ios","size":"1024x1024","filename":"Calculator.png"}]}))
    run("xcrun","swift","-module-cache-path",BUILD/"ModuleCache",HERE/"Icon.swift",
        ROOT/"icons/calculator.svg",BUILD)


def local_sign(app):
    run("codesign","--force","--sign","-","--timestamp=none",app)
    run("codesign","--verify","--strict","--verbose=2",app)


def verify_web(folder):
    def contents(root):
        return {str(p.relative_to(root)):p.read_bytes() for p in root.rglob("*") if p.is_file()}
    original = contents(WEB)
    if original != contents(folder):
        raise ValueError("Packaged client web assets differ from the unified build")
    print("PASS",len(original),"unchanged web files in",folder,flush=True)


def add_test_script(resources):
    shutil.copyfile(ROOT/"tests/apple-native.js",resources/"apple-native.js")


def mac(test_id=None, test_arch=None):
    run("iconutil","--convert","icns",BUILD/"Calculator.iconset","-o",BUILD/"Calculator.icns")
    folder = BUILD / ("mac-test" if test_id else "mac-dmg")
    if folder.exists():
        shutil.rmtree(folder)
    app = folder / MACNAME
    data = app / "Contents/Resources"
    bin_dir = app / "Contents/MacOS"
    bin_dir.mkdir(parents=True)
    shutil.copytree(WEB,data/"client-web")
    shutil.copyfile(BUILD/"Calculator.icns",data/"Calculator.icns")
    info = dict(CFBundleDevelopmentRegion="zh_CN",CFBundleIdentifier=test_id or BID,
                CFBundleDisplayName="CW Calculator",CFBundleName="CW Calculator",
                CFBundleExecutable="Calculator",CFBundleVersion=str(NUMBER),
                CFBundlePackageType="APPL",CFBundleIconFile="Calculator.icns",
                LSMinimumSystemVersion="13.0",CFBundleInfoDictionaryVersion="6.0",
                NSHighResolutionCapable=True,CFBundleShortVersionString=VERSION,
                NSHumanReadableCopyright="非官方科学计算器模拟器 · 本地离线版")
    (app/"Contents/Info.plist").write_bytes(plistlib.dumps(info))
    targets = [test_arch or platform.machine()] if test_id else ["arm64","x86_64"]
    executables = []
    swift = sorted((HERE/"Sources").glob("*.swift"))
    if test_id:
        swift += ["-DCLIENT_TEST", HERE/"Tests/NativeTests.swift"]
        add_test_script(data)
    for cpu in targets:
        binary = BUILD / ("Calculator-"+cpu)
        run("xcrun","--sdk","macosx","swiftc","-swift-version","5","-Osize","-parse-as-library",
            "-target",cpu+"-apple-macos13.0","-module-cache-path",BUILD/"ModuleCache",
            *swift,"-o",binary)
        executables.append(binary)
    binary = bin_dir/"Calculator"
    run("lipo","-create",*executables,"-output",binary)
    for cpu in targets:
        run("lipo","-verify_arch",cpu,binary)
    verify_web(data/"client-web")
    local_sign(app)
    if test_id:
        return app
    os.symlink("/Applications",folder/"Applications")
    run("hdiutil","create","-quiet","-ov","-format","UDZO","-fs","HFS+",
        "-volname","CW Calculator "+VERSION,"-srcfolder",folder,DMG)
    run("hdiutil","verify",DMG)
    print("Created",DMG)
    return app


def ios(simulator=True, test_id=None):
    sdk = "iphonesimulator" if simulator else "iphoneos"
    if test_id and not simulator:
        raise ValueError("Tests can be built only for the Simulator")
    kind = "simulator" if simulator else "device-unsigned"
    out = BUILD / ("ios-test" if test_id else "ios-"+kind)
    args = ["xcodebuild","-project",HERE/"Calculator.xcodeproj","-target","Calculator",
            "-configuration","Release","-sdk",sdk,"-quiet",
            "CONFIGURATION_BUILD_DIR="+str(out),"OBJROOT="+str(BUILD/"Objects"/out.name),
            "SYMROOT="+str(BUILD/"Products"/out.name),"CODE_SIGNING_ALLOWED=NO",
            "CODE_SIGNING_REQUIRED=NO","CODE_SIGN_IDENTITY=","ARCHS=arm64","ONLY_ACTIVE_ARCH=NO"]
    if test_id:
        args.extend(["SWIFT_ACTIVE_COMPILATION_CONDITIONS=CLIENT_TEST","PRODUCT_BUNDLE_IDENTIFIER="+test_id])
    run(*args,"build")
    app = out/"Calculator.app"
    verify_web(app/"client-web")
    if test_id:
        add_test_script(app)
    if simulator:
        local_sign(app)
    if test_id:
        return app
    if not simulator and (app/"_CodeSignature").exists():
        raise ValueError("Unexpected device signature")
    artifact = PACKAGES / (BASENAME+"iOS-"+kind+"-v"+VERSION+".zip")
    with zipfile.ZipFile(artifact, "w", compression=zipfile.ZIP_DEFLATED) as z:
        for f in sorted(app.rglob("*")):
            if f.is_file():
                z.write(f,f.relative_to(out))
    with zipfile.ZipFile(artifact) as z:
        assert z.testzip() is None
    print("Created",artifact)
    return app


if __name__ == "__main__":
    cli = argparse.ArgumentParser()
    cli.add_argument("target",choices=["prepare","macos","ios","all"])
    target = cli.parse_args().target
    prepare()
    if target in ("macos","all"):
        mac()
    if target in ("ios","all"):
        ios()
        ios(simulator=False)
