package io.cwcalc.offline;

import android.content.res.AssetManager;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Map;

/** HTTPS identifies a stable DOM Storage origin, never a network server.
 * All requests get a local answer. Only packaged paths are reachable. */
class LocalWeb extends WebViewClient {
    static final String ORIGIN = "https://appassets.androidplatform.net/";
    static final String HOME = ORIGIN + "index.html";
    private final AssetManager assets;

    LocalWeb(AssetManager assets) {
        this.assets = assets;
    }

    @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
        return !request.isForMainFrame() || !HOME.equals(request.getUrl().toString());
    }

    @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
        String url = request.getUrl().toString();
        if ("GET".equals(request.getMethod()) && url.startsWith(ORIGIN)
                && (!request.isForMainFrame() || HOME.equals(url))) {
            String path = url.substring(ORIGIN.length());
            String mime = AssetList.type(path);
            if (mime != null) {
                Map<String,String> headers = new HashMap<>();
                headers.put("Cache-Control", "no-store");
                headers.put("X-Content-Type-Options", "nosniff");
                headers.put("Content-Security-Policy", "default-src 'self'; script-src 'self'; "
                        + "img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; "
                        + "frame-src 'none'; frame-ancestors 'none'; object-src 'none'; "
                        + "base-uri 'none'; form-action 'none'; connect-src 'none'; worker-src 'none'");
                try {
                    InputStream data = assets.open(path, AssetManager.ACCESS_STREAMING);
                    String charset = mime.startsWith("font/") || "image/png".equals(mime) ? null : "UTF-8";
                    return new WebResourceResponse(mime, charset, 200, "OK", headers, data);
                } catch (IOException ignored) {
                    // Missing assets must not fall through to the network.
                }
            }
        }
        return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found", null,
                new ByteArrayInputStream(new byte[0]));
    }
}
