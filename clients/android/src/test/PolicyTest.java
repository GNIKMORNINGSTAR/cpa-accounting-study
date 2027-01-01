package io.github.gnikmorningstar.study;

public final class PolicyTest {
    public static void main(String[] args) {
        String home = "https://study.local/";
        String repo = "https://api.github.com/repos/GNIKMORNINGSTAR/cpa-study-data";
        assert Policy.home(home);
        assert Policy.home(home + "index.html#learn");
        assert Policy.asset(home + "native-adapter.js").equals("native-adapter.js");
        assert Policy.asset(home + "data.json").equals("data.json");
        assert Policy.asset(home + "sw.js") == null;
        assert Policy.asset(home + "update.html") == null;
        assert Policy.asset("https://study.local.evil.example/index.html") == null;
        assert Policy.asset("https://study.local@other.invalid/index.html") == null;
        assert Policy.asset("https://study.local:8443/index.html") == null;
        assert Policy.asset(home + "../other.js") == null;
        assert Policy.asset(home + "%2e%2e/other.js") == null;
        assert Policy.asset("file:///android_asset/index.html") == null;
        assert Policy.sync(repo, "GET");
        assert Policy.sync(repo + "/contents/study.enc.json?ref=main", "GET");
        assert Policy.sync(repo + "/contents/study.enc.json", "PUT");
        assert Policy.sync(repo + "/contents/study.enc.json", "OPTIONS");
        assert Policy.sync(repo + "/git/blobs/0123456789012345678901234567890123456789", "GET");
        assert !Policy.sync(repo + "/git/blobs/not-a-blob", "GET");
        assert !Policy.sync(repo + "/contents/other.json", "PUT");
        assert !Policy.sync(repo + "/contents/study.enc.json", "DELETE");
        assert !Policy.sync(repo, "PUT");
        assert !Policy.sync(repo.replace("api.github.com", "api.github.com.evil.example"), "GET");
        assert !Policy.sync(repo.replace("cpa-study-data", "other"), "GET");
        assert !Policy.sync(repo.replace("https", "http"), "GET");
        assert Policy.external("https://www.cicpa.org.cn/");
        assert !Policy.external("https://account@example.invalid");
        assert !Policy.external("javascript:void(0)");
        assert !Policy.external("intent://other");
        assert !Policy.external(home);
        assert !Policy.external(repo);
        assert Policy.exportType("会计练习.docx") != null;
        assert Policy.exportType("学习记录.json") != null;
        assert Policy.exportType("archive.exe") == null;
        assert Policy.exportType("..\\study.json") == null;
        assert Policy.exportType("tmp/study.json") == null;
        assert Policy.exportType("test\u202e.docx") == null;
        assert Policy.exportType("test\n.docx") == null;
        System.out.println("PASS Android local assets, sync routes, link boundaries and document names");
    }
}
