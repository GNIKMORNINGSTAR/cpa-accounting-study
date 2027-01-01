package io.github.gnikmorningstar.study;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.content.res.Configuration;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.util.Base64;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.*;
import android.widget.FrameLayout;
import android.window.OnBackInvokedDispatcher;
import org.json.JSONObject;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public final class StudyActivity extends Activity {
    private static final int IMPORT = 1, EXPORT = 2;
    private final ExecutorService io = Executors.newSingleThreadExecutor();
    private WebView web;
    private SyncVault vault;
    private ValueCallback<Uri[]> pendingImport;
    private byte[] pendingExport;
    private int exportId;
    private boolean failed;

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        vault = new SyncVault(getNoBackupFilesDir());
        FrameLayout root = new FrameLayout(this);
        setContentView(root);
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            root.setOnApplyWindowInsetsListener((v, insets) -> {
                Insets safe = insets.getInsets(WindowInsets.Type.systemBars()
                    | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                v.setPadding(safe.left, safe.top, safe.right, safe.bottom);
                return WindowInsets.CONSUMED;
            });
        }
        if (Build.VERSION.SDK_INT >= 33) {
            setRecentsScreenshotEnabled(false);
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::back);
        }
        PackageInfo provider = WebView.getCurrentWebViewPackage();
        if (provider == null) {
            fail("请启用或更新 Android System WebView 后重试。");
            return;
        }
        WebView.setWebContentsDebuggingEnabled(false);
        web = new WebView(this);
        web.setImportantForAutofill(View.IMPORTANT_FOR_AUTOFILL_NO_EXCLUDE_DESCENDANTS);
        boolean dark = (getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK)
            == Configuration.UI_MODE_NIGHT_YES;
        web.setBackgroundColor(dark ? 0xff191919 : 0xfff7f7f7);
        root.addView(web, new FrameLayout.LayoutParams(-1, -1));
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        s.setSupportMultipleWindows(true); // onCreateWindow rejects popups by default
        s.setJavaScriptCanOpenWindowsAutomatically(false);
        s.setGeolocationEnabled(false);
        s.setCacheMode(WebSettings.LOAD_NO_CACHE);
        CookieManager.getInstance().setAcceptCookie(false);
        web.setWebViewClient(new LocalClient());
        web.setWebChromeClient(new Picker());
        web.addJavascriptInterface(new Bridge(), "StudyAndroid");
        web.loadUrl(Policy.HOME);
    }

    private void fail(String message) {
        if (failed || isFinishing() || isDestroyed()) return;
        failed = true;
        new AlertDialog.Builder(this).setTitle("学习空间暂时无法启动").setMessage(message)
            .setPositiveButton("重试", (d, i) -> recreate())
            .setNegativeButton("关闭", (d, i) -> finish())
            .setCancelable(false).show();
    }

    private final class LocalClient extends WebViewClient {
        @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
            return !r.isForMainFrame() || !Policy.home(r.getUrl().toString());
        }

        @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
            String url = r.getUrl().toString();
            String file = Policy.asset(url);
            if ("GET".equals(r.getMethod()) && file != null && (!r.isForMainFrame() || Policy.home(url))) {
                try {
                    InputStream stream = getAssets().open(file);
                    Map<String,String> headers = new HashMap<>();
                    headers.put("Content-Security-Policy", Policy.CSP);
                    headers.put("X-Content-Type-Options", "nosniff");
                    headers.put("Cache-Control", "no-store");
                    headers.put("Referrer-Policy", "no-referrer");
                    return new WebResourceResponse(Policy.mime(file),
                        file.endsWith(".png") ? null : "UTF-8", 200, "OK", headers, stream);
                } catch (IOException missing) { /* No asset fallback to the network. */ }
            }
            if (!r.isForMainFrame() && Policy.sync(url, r.getMethod())) return null;
            return new WebResourceResponse("text/plain", "UTF-8", 403, "Blocked", null, null);
        }

        @Override public void onPageFinished(WebView v, String url) {
            if (!Policy.home(url)) return;
            v.evaluateJavascript("!!(window.isSecureContext && window.crypto && crypto.subtle && " +
                "crypto.randomUUID && window.DecompressionStream && window.StudyNativeReply)", ok -> {
                if (!"true".equals(ok)) fail("当前网页组件缺少离线解包或安全同步能力，请更新 Android System WebView。");
            });
        }

        @Override public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError err) {
            if (r.isForMainFrame()) fail("本机课程打开失败。请保留应用数据并重试。");
        }

        @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail info) {
            if (web == v) {
                ((FrameLayout) v.getParent()).removeView(v);
                web = null;
                v.destroy();
            }
            fail("系统已暂停学习页面，重新打开可恢复已保存的学习记录。");
            return true;
        }
    }

    private boolean active() {
        return !isDestroyed() && !isFinishing() && web != null && Policy.home(web.getUrl());
    }

    // Calls are limited to the local document. CSP disables frames, workers and remote JS.
    private final class Bridge {
        @JavascriptInterface public void postMessage(String raw) {
            if (raw == null || raw.length() > 48 * 1024 * 1024) return;
            runOnUiThread(() -> {
                if (!active()) return;
                io.execute(() -> {
                    int id = 0;
                    try {
                        JSONObject request = new JSONObject(raw);
                        id = request.getInt("id");
                        if (id <= 0) return;
                        dispatch(id, request);
                    } catch (Exception invalid) {
                        if (id > 0) reply(id, false, "");
                    }
                });
            });
        }
    }

    private void dispatch(int id, JSONObject request) throws Exception {
        switch (request.getString("op")) {
            case "load": reply(id, true, vault.load()); break;
            case "save": vault.save(request.getString("value")); reply(id, true, ""); break;
            case "clear": vault.clear(); reply(id, true, ""); break;
            case "export":
                String name = request.getString("name");
                String type = Policy.exportType(name);
                if (type == null) throw new IllegalArgumentException();
                byte[] bytes = Base64.decode(request.getString("base64"), Base64.NO_WRAP);
                runOnUiThread(() -> exportDocument(id, name, type, bytes));
                break;
            case "open":
                String url = request.getString("value");
                if (!Policy.external(url)) throw new IllegalArgumentException();
                runOnUiThread(() -> {
                    if (!active()) return;
                    try {
                        startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))
                            .addCategory(Intent.CATEGORY_BROWSABLE));
                        reply(id, true, "");
                    } catch (ActivityNotFoundException | SecurityException e) {
                        reply(id, false, "");
                    }
                });
                break;
            default: reply(id, false, "");
        }
    }

    private void reply(int id, boolean ok, String value) {
        runOnUiThread(() -> {
            if (active()) web.evaluateJavascript("window.StudyNativeReply(" + id + "," + ok + ","
                + JSONObject.quote(value) + ")", null);
        });
    }

    private final class Picker extends WebChromeClient {
        @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> callback,
                FileChooserParams params) {
            if (!active() || pendingImport != null || pendingExport != null) return false;
            Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT)
                .setType("application/json").addCategory(Intent.CATEGORY_OPENABLE);
            try {
                startActivityForResult(intent, IMPORT);
                pendingImport = callback;
                return true;
            } catch (ActivityNotFoundException | SecurityException e) {
                return false;
            }
        }
    }

    private void exportDocument(int id, String name, String type, byte[] bytes) {
        if (!active()) return;
        if (pendingImport != null || pendingExport != null) { reply(id, false, ""); return; }
        Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT).setType(type)
            .putExtra(Intent.EXTRA_TITLE, name).addCategory(Intent.CATEGORY_OPENABLE);
        try {
            startActivityForResult(intent, EXPORT);
            pendingExport = bytes;
            exportId = id;
        } catch (ActivityNotFoundException | SecurityException e) {
            reply(id, false, "");
        }
    }

    @Override protected void onActivityResult(int code, int result, Intent intent) {
        super.onActivityResult(code, result, intent);
        Uri uri = result == RESULT_OK && intent != null ? intent.getData() : null;
        boolean chosen = uri != null && "content".equals(uri.getScheme());
        if (code == IMPORT && pendingImport != null) {
            pendingImport.onReceiveValue(chosen ? new Uri[]{uri} : null);
            pendingImport = null;
        } else if (code == EXPORT && pendingExport != null) {
            byte[] bytes = pendingExport;
            int id = exportId;
            pendingExport = null;
            if (!chosen) { reply(id, false, ""); return; }
            io.execute(() -> {
                try (OutputStream out = getContentResolver().openOutputStream(uri, "wt")) {
                    if (out == null) throw new IOException();
                    out.write(bytes);
                } catch (Exception e) {
                    reply(id, false, "");
                    return;
                }
                reply(id, true, "");
            });
        }
    }

    @Override public void onBackPressed() { back(); }
    private void back() {
        if (!active()) { moveTaskToBack(true); return; }
        web.evaluateJavascript("window.StudyNativeBack && window.StudyNativeBack()", result -> {
            if (!"true".equals(result)) moveTaskToBack(true);
        });
    }

    @Override protected void onPause() {
        if (web != null) web.onPause();
        super.onPause();
    }

    @Override protected void onResume() {
        super.onResume();
        if (web != null) web.onResume();
    }

    @Override protected void onDestroy() {
        if (pendingImport != null) pendingImport.onReceiveValue(null);
        if (web != null) {
            web.removeJavascriptInterface("StudyAndroid");
            ((FrameLayout) web.getParent()).removeView(web);
            web.destroy();
            web = null;
        }
        io.shutdown();
        super.onDestroy();
    }
}
