package io.github.gnikmorningstar.study;

import java.net.URI;

/** Closed local origin. No network fallback for missing packaged resources. */
final class Policy {
    static final String HOME = "https://study.local/index.html";
    static final String CSP = "default-src 'none'; script-src 'self' 'unsafe-inline'; "
        + "style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; "
        + "connect-src 'self' https://api.github.com; media-src 'self' blob:; "
        + "frame-src 'none'; frame-ancestors 'none'; worker-src 'none'; "
        + "base-uri 'none'; form-action 'none'; manifest-src 'self'";
    private static final String REPO = "/repos/GNIKMORNINGSTAR/cpa-study-data";

    private static URI https(String raw) {
        if (raw == null) return null;
        try {
            URI url = URI.create(raw);
            if (!"https".equals(url.getScheme()) || url.getHost() == null ||
                !url.getHost().equals(url.getRawAuthority())) return null;
            return url;
        } catch (IllegalArgumentException invalid) {
            return null;
        }
    }

    static String asset(String raw) {
        URI url = https(raw);
        if (url == null || !"study.local".equals(url.getHost())) return null;
        String path = url.getRawPath();
        if (path.isEmpty() || path.equals("/")) return "index.html";
        if (!path.matches("/[a-zA-Z0-9_-][a-zA-Z0-9._-]*")) return null;
        String file = path.substring(1);
        return mime(file) != null ? file : null;
    }

    static boolean home(String raw) {
        return "index.html".equals(asset(raw));
    }

    static String mime(String file) {
        if (file.equals("index.html")) return "text/html";
        if (file.endsWith(".js") && !file.equals("sw.js")) return "application/javascript";
        if (file.endsWith(".css")) return "text/css";
        if (file.endsWith(".json")) return "application/json";
        if (file.endsWith(".png")) return "image/png";
        if (file.endsWith(".svg")) return "image/svg+xml";
        if (file.endsWith(".webmanifest")) return "application/manifest+json";
        return null;
    }

    static boolean sync(String raw, String method) {
        URI url = https(raw);
        if (url == null || !"api.github.com".equals(url.getHost())) return false;
        String path = url.getRawPath();
        boolean doc = path.equals(REPO + "/contents/study.enc.json");
        if ("PUT".equals(method)) return doc;
        if (!"GET".equals(method) && !"OPTIONS".equals(method)) return false;
        return doc || REPO.equals(path) || path.matches(REPO + "/git/blobs/[0-9a-f]{40}");
    }

    static boolean external(String raw) {
        URI url = https(raw);
        return url != null && !"study.local".equalsIgnoreCase(url.getHost())
            && !"api.github.com".equalsIgnoreCase(url.getHost());
    }

    static String exportType(String name) {
        if (name == null || name.length() > 180 ||
            name.indexOf('/') >= 0 || name.indexOf('\\') >= 0 ||
            name.codePoints().anyMatch(c -> Character.isISOControl(c) ||
                Character.getType(c) == Character.FORMAT)) return null;
        if (name.endsWith(".json")) return "application/json";
        if (name.endsWith(".docx")) return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
        return null;
    }
}
