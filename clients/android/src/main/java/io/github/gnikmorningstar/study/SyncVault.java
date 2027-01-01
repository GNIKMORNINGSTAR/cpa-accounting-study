package io.github.gnikmorningstar.study;

import android.security.keystore.KeyGenParameterSpec;
import android.security.keystore.KeyProperties;
import android.util.AtomicFile;
import java.io.File;
import java.io.FileOutputStream;
import java.nio.charset.StandardCharsets;
import java.security.KeyStore;
import javax.crypto.Cipher;
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;
import javax.crypto.spec.GCMParameterSpec;

/** One optional credential, encrypted with a non-exportable, app-scoped Keystore key.
 * All operations run on the Activity's serial IO executor. */
final class SyncVault {
    private static final String ALIAS = "study.sync.v1";
    private static final String PROVIDER = "AndroidKeyStore";
    private static final int IV_LENGTH = 12;
    private final AtomicFile file;

    SyncVault(File dir) {
        file = new AtomicFile(new File(dir, "sync-v1.bin"));
    }

    private SecretKey key(boolean create) throws Exception {
        KeyStore store = KeyStore.getInstance(PROVIDER);
        store.load(null);
        SecretKey existing = (SecretKey) store.getKey(ALIAS, null);
        if (existing != null) return existing;
        if (!create) throw new IllegalStateException();
        KeyGenerator generator = KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES, PROVIDER);
        generator.init(new KeyGenParameterSpec.Builder(ALIAS,
                KeyProperties.PURPOSE_ENCRYPT | KeyProperties.PURPOSE_DECRYPT)
            .setKeySize(256)
            .setBlockModes(KeyProperties.BLOCK_MODE_GCM)
            .setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE).build());
        return generator.generateKey();
    }

    String load() throws Exception {
        if (!file.getBaseFile().exists()) return "";
        byte[] data = file.readFully();
        if (data.length <= IV_LENGTH + 16) throw new IllegalStateException();
        Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding");
        cipher.init(Cipher.DECRYPT_MODE, key(false), new GCMParameterSpec(128, data, 0, IV_LENGTH));
        return new String(cipher.doFinal(data, IV_LENGTH, data.length - IV_LENGTH), StandardCharsets.UTF_8);
    }

    void save(String value) throws Exception {
        if (!value.startsWith("CPS1.") || value.length() > 16384) throw new IllegalArgumentException();
        Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding");
        cipher.init(Cipher.ENCRYPT_MODE, key(true));
        byte[] iv = cipher.getIV();
        if (iv.length != IV_LENGTH) throw new IllegalStateException();
        byte[] encrypted = cipher.doFinal(value.getBytes(StandardCharsets.UTF_8));
        FileOutputStream out = file.startWrite();
        try {
            out.write(iv);
            out.write(encrypted);
            file.finishWrite(out);
        } catch (Exception e) {
            file.failWrite(out);
            throw e;
        }
        if (!value.equals(load())) throw new IllegalStateException();
    }

    void clear() throws Exception {
        file.delete();
        KeyStore store = KeyStore.getInstance(PROVIDER);
        store.load(null);
        if (store.containsAlias(ALIAS)) store.deleteEntry(ALIAS);
        if (file.getBaseFile().exists()) throw new IllegalStateException();
    }
}
