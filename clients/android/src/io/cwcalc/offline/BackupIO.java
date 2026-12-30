package io.cwcalc.offline;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.ByteBuffer;
import java.nio.charset.StandardCharsets;

/** Transfer only plain UTF-8 JSON. The common data layer owns schema validation. */
final class BackupIO {
    static final int MAX_BYTES = 2 * 1024 * 1024;

    static String name(String requested) {
        return requested != null && requested.matches("[A-Za-z0-9_.-]{1,92}\\.json")
                ? requested : "CW-Calculator.json";
    }

    static String read(InputStream source) throws IOException {
        if (source == null) throw new IOException("Missing stream");
        try (InputStream in = source) {
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            byte[] buf = new byte[8192];
            int count;
            while ((count = in.read(buf)) != -1) {
                if (count == 0 || count > MAX_BYTES - out.size()) throw new IOException("Invalid size");
                out.write(buf, 0, count);
            }
            if (out.size() == 0) throw new IOException("Empty file");
            String value = StandardCharsets.UTF_8.newDecoder().decode(ByteBuffer.wrap(out.toByteArray())).toString();
            return value.startsWith("\uFEFF") ? value.substring(1) : value;
        }
    }

    static byte[] encode(String value) throws IOException {
        byte[] bytes = value.getBytes(StandardCharsets.UTF_8);
        if (bytes.length == 0 || bytes.length > MAX_BYTES) throw new IOException("Invalid backup size");
        return bytes;
    }

    static void write(OutputStream target, byte[] bytes) throws IOException {
        if (target == null) throw new IOException("Missing stream");
        try (OutputStream out = target) {
            out.write(bytes);
            out.flush();
        }
    }

    private BackupIO() {}
}
