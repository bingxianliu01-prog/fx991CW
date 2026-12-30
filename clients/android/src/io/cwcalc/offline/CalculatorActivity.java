package io.cwcalc.offline;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.Gravity;
import android.view.WindowInsets;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.widget.FrameLayout;
import android.widget.TextView;
import java.io.IOException;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import org.json.JSONException;
import org.json.JSONObject;

public final class CalculatorActivity extends Activity {
    private static final int FILE = 41;
    private final ExecutorService io = Executors.newSingleThreadExecutor();
    private WebView web;
    private long waiting = -1;
    private byte[] outgoing;
    private boolean ready;

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(0xffe2e3e3);
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            root.setOnApplyWindowInsetsListener((v, insets) -> {
                android.graphics.Insets safe = insets.getInsets(WindowInsets.Type.systemBars()
                        | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                v.setPadding(safe.left, safe.top, safe.right, safe.bottom);
                return WindowInsets.CONSUMED;
            });
        } else {
            // The pre-edge-to-edge decor already reserves the system bars.
            root.setFitsSystemWindows(true);
        }
        setContentView(root);
        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                    android.window.OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::back);
        }
        try {
            web = new WebView(this);
        } catch (RuntimeException unavailable) {
            failure(R.string.no_browser);
            return;
        }
        web.setBackgroundColor(0xffe2e3e3);
        web.setOverScrollMode(WebView.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);
        web.setHorizontalScrollBarEnabled(false);
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setBlockNetworkLoads(true);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setCacheMode(WebSettings.LOAD_NO_CACHE);
        settings.setSupportZoom(false);
        settings.setTextZoom(100);
        settings.setJavaScriptCanOpenWindowsAutomatically(false);
        web.setWebViewClient(new LocalWeb(getAssets()) {
            @Override public void onPageFinished(WebView view, String url) {
                if (web != view || !LocalWeb.HOME.equals(url)) return;
                view.evaluateJavascript("!!(window.calculatorData && typeof window.fxBack==='function' && "
                        + "document.querySelectorAll('[data-key]').length>=48)", value -> {
                    if (web != view) return;
                    ready = "true".equals(value);
                    if (!ready) failure(R.string.startup_error);
                });
            }
        });
        web.addJavascriptInterface(new Files(), "fxNative");
        root.addView(web, new FrameLayout.LayoutParams(-1, -1));
        web.loadUrl(LocalWeb.HOME);
    }

    private void failure(int message) {
        TextView text = new TextView(this);
        text.setGravity(Gravity.CENTER);
        text.setPadding(50, 50, 50, 50);
        text.setText(message);
        setContentView(text);
    }

    @Override public void onBackPressed() { back(); }
    private void back() {
        if (web == null || !ready) {
            finish();
            return;
        }
        web.evaluateJavascript("!!(window.fxBack && window.fxBack())", used -> {
            if (web != null && !"true".equals(used)) moveTaskToBack(true);
        });
    }

    private final class Files {
        @JavascriptInterface public void postMessage(String message) {
            if (message == null || message.length() > 2 * BackupIO.MAX_BYTES + 1024) return;
            runOnUiThread(() -> chooseFile(message));
        }
    }

    private void chooseFile(String message) {
        if (web == null || !LocalWeb.HOME.equals(web.getUrl())) return;
        long id = -1;
        try {
            JSONObject request = new JSONObject(message);
            id = request.getLong("id");
            if (id < 0 || id > 9007199254740991L) return;
            if (waiting >= 0) {
                if (id != waiting) reply(id, "error", "");
                return;
            }
            String action = request.getString("action");
            boolean save = "save".equals(action);
            if (!save && !"open".equals(action)) {
                reply(id, "error", "");
                return;
            }
            Intent intent = new Intent(save ? Intent.ACTION_CREATE_DOCUMENT : Intent.ACTION_OPEN_DOCUMENT);
            intent.addCategory(Intent.CATEGORY_OPENABLE);
            // Some system file managers classify .json as text/plain or octet-stream.
            intent.setType(save ? "application/json" : "*/*");
            intent.putExtra(Intent.EXTRA_LOCAL_ONLY, true);
            if (save) {
                intent.putExtra(Intent.EXTRA_TITLE, BackupIO.name(request.optString("name")));
                outgoing = BackupIO.encode(request.getString("text"));
            }
            waiting = id;
            startActivityForResult(intent, FILE);
        } catch (RuntimeException | JSONException | IOException failed) {
            if (id >= 0) reply(id, "error", "");
        }
    }

    @Override protected void onActivityResult(int code, int result, Intent data) {
        super.onActivityResult(code, result, data);
        if (code != FILE || waiting < 0) return;
        final long id = waiting;
        if (result != RESULT_OK) {
            reply(id, "cancel", "");
            return;
        }
        Uri uri = data == null ? null : data.getData();
        if (uri == null || !"content".equals(uri.getScheme())) {
            reply(id, "error", "");
            return;
        }
        byte[] bytes = outgoing;
        io.execute(() -> {
            try {
                String text;
                if (bytes == null) {
                    text = BackupIO.read(getContentResolver().openInputStream(uri));
                } else {
                    BackupIO.write(getContentResolver().openOutputStream(uri, "wt"), bytes);
                    text = "";
                }
                runOnUiThread(() -> reply(id, "ok", text));
            } catch (RuntimeException | IOException failed) {
                runOnUiThread(() -> reply(id, "error", ""));
            }
        });
    }

    private void reply(long id, String status, String text) {
        if (id == waiting) {
            waiting = -1;
            outgoing = null;
        }
        if (web == null || !LocalWeb.HOME.equals(web.getUrl())) return;
        String quoted = JSONObject.quote(text).replace("\u2028", "\\u2028").replace("\u2029", "\\u2029");
        web.evaluateJavascript("window.fxReply(" + id + ",'" + status + "'," + quoted + ")", null);
    }

    @Override protected void onPause() {
        if (web != null) web.onPause();
        super.onPause();
    }

    @Override protected void onResume() {
        super.onResume();
        if (web != null) {
            web.getSettings().setTextZoom(100);
            web.onResume();
        }
    }

    @Override protected void onDestroy() {
        io.shutdownNow();
        if (web != null) {
            web.removeJavascriptInterface("fxNative");
            if (web.getParent() instanceof android.view.ViewGroup)
                ((android.view.ViewGroup) web.getParent()).removeView(web);
            web.destroy();
            web = null;
        }
        super.onDestroy();
    }
}
