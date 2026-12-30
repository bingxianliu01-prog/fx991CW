package io.cwcalc.offline;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.Arrays;

/** Host-JVM checks against the production UTF-8 stream codec and generated routes. */
public final class AndroidChecks {
    interface BadInput { void read() throws IOException; }

    static void reject(BadInput task) {
        try { task.read(); throw new AssertionError("Expected rejection"); }
        catch (IOException expected) { /* bad input */ }
    }

    static String transfer(String text) throws IOException {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        BackupIO.write(out, BackupIO.encode(text));
        return BackupIO.read(new ByteArrayInputStream(out.toByteArray()));
    }

    public static void main(String[] names) throws Exception {
        String json = "{\"value\":\"中文 π √x ﹙ⅈ﹚ \\\" \\\\ z𠀀\"}";
        assert transfer(json).equals(json);
        assert transfer("\uFEFF" + json).equals(json);
        byte[] block = new byte[BackupIO.MAX_BYTES];
        Arrays.fill(block, (byte) 'x');
        String max = new String(block, StandardCharsets.UTF_8);
        assert transfer(max).equals(max);
        reject(() -> transfer(max + 'x'));
        reject(() -> transfer(""));
        reject(() -> BackupIO.read(null));
        reject(() -> BackupIO.write(null, block));
        reject(() -> BackupIO.read(new ByteArrayInputStream(new byte[0])));
        reject(() -> BackupIO.read(new ByteArrayInputStream(new byte[]{(byte) 0xC0, (byte) 0xAF})));
        reject(() -> BackupIO.read(new ByteArrayInputStream(new byte[BackupIO.MAX_BYTES+1])));
        assert BackupIO.name("fx-999CN-CW-II-2026-12-30T11-10-00.json").startsWith("fx-");
        for (String unsafe : new String[]{"../data.json", "/file.json", "data.txt", null}) {
            assert BackupIO.name(unsafe).equals("CW-Calculator.json");
        }
        System.out.println("PASS Java byte transfer, 2 MiB limit, malformed UTF-8, BOM, names, null/error paths");
        for (String name : names) assert AssetList.type(name) != null : name;
        for (String unsafe : new String[]{"../data.js", "data.js?x", "/index.html", "http://example.org",
                                        "sw.js", "content://files", "file:///data/db"}) {
            assert AssetList.type(unsafe) == null : unsafe;
        }
        assert AssetList.type("fonts/menu-han.woff2").equals("font/woff2");
        assert AssetList.type("index.html").equals("text/html");
        assert AssetList.type("calculator.js").equals("application/javascript");
        System.out.println("PASS " + names.length + " exact local routes, MIME types, 7 rejected paths");
    }
}
