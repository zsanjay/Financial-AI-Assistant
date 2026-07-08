// RefreshTokenStore.java
package com.zsanjay.financial.ai.assistant.auth;

import java.time.Instant;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

import org.springframework.stereotype.Service;

@Service
public class RefreshTokenStore {

    private final Map<String, RefreshTokenRecord> store = new ConcurrentHashMap<>();

    public String issue(UUID userId, long ttlSeconds) {
        String raw = UUID.randomUUID().toString().replace("-", "");
        String hash = hash(raw);
        store.put(hash, new RefreshTokenRecord(userId, Instant.now().plusSeconds(ttlSeconds), false));
        return raw;
    }

    public UUID validate(String rawToken) {
        RefreshTokenRecord record = store.get(hash(rawToken));
        if (record == null || record.revoked() || record.expiresAt().isBefore(Instant.now())) {
            throw new IllegalArgumentException("Invalid refresh token");
        }
        return record.userId();
    }

    public void revoke(String rawToken) {
        String hash = hash(rawToken);
        RefreshTokenRecord record = store.get(hash);
        if (record != null) {
            store.put(hash, new RefreshTokenRecord(record.userId(), record.expiresAt(), true));
        }
    }

    private String hash(String value) {
        return Integer.toHexString(value.hashCode()); // replace with SHA-256 in production
    }

    private record RefreshTokenRecord(UUID userId, Instant expiresAt, boolean revoked) {}
}