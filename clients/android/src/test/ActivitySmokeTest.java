package io.github.gnikmorningstar.study;

import static org.junit.Assert.*;
import android.content.pm.PackageInfo;
import android.webkit.WebView;
import android.webkit.WebSettings;
import android.view.ViewGroup;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.robolectric.Robolectric;
import org.robolectric.RobolectricTestRunner;
import org.robolectric.annotation.Config;
import org.robolectric.shadows.ShadowWebView;
import org.robolectric.shadows.ShadowAlertDialog;
import static org.robolectric.Shadows.shadowOf;

@RunWith(RobolectricTestRunner.class)
@Config(sdk=35,manifest=Config.NONE)
public class ActivitySmokeTest {
    @Test public void opensPackagedPage() {
        ShadowWebView.setCurrentWebViewPackage(new PackageInfo());
        try (var activity=Robolectric.buildActivity(StudyActivity.class).setup()) {
            ViewGroup content=activity.get().findViewById(android.R.id.content);
            WebView web=(WebView)((ViewGroup)content.getChildAt(0)).getChildAt(0);
            assertEquals(Policy.HOME, shadowOf(web).getLastLoadedUrl());
            assertNotNull(shadowOf(web).getJavascriptInterface("StudyAndroid"));
            assertTrue(web.getSettings().getJavaScriptEnabled());
            assertTrue(web.getSettings().getDomStorageEnabled());
            assertFalse(web.getSettings().getAllowFileAccess());
            assertFalse(web.getSettings().getAllowContentAccess());
            assertEquals(WebSettings.MIXED_CONTENT_NEVER_ALLOW, web.getSettings().getMixedContentMode());
            activity.pause().resume();
            assertFalse(activity.get().isFinishing());
        }
    }
    @Test public void missingWebViewStopsStartup() {
        ShadowWebView.setCurrentWebViewPackage(null);
        try (var activity=Robolectric.buildActivity(StudyActivity.class).setup()) {
            assertTrue(ShadowAlertDialog.getLatestAlertDialog().isShowing());
        }
    }
}
