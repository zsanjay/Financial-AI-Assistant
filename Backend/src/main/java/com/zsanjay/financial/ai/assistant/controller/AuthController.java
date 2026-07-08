package com.zsanjay.financial.ai.assistant.controller;

import com.zsanjay.financial.ai.assistant.api.AuthApi;
import com.zsanjay.financial.ai.assistant.model.AuthResponse;
import com.zsanjay.financial.ai.assistant.model.LoginRequest;
import com.zsanjay.financial.ai.assistant.model.RefreshTokenRequest;
import com.zsanjay.financial.ai.assistant.service.AuthService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class AuthController implements AuthApi {

    private final Logger logger = LoggerFactory.getLogger(this.getClass());

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }
    @Override
    public ResponseEntity<AuthResponse> authLoginPost(LoginRequest loginRequest) {
        logger.info("Login Request: {}", loginRequest);
        return ResponseEntity.ok(authService.login(loginRequest));
    }

    @Override
    public ResponseEntity<Void> authLogoutPost() {
        return null;
    }

    @Override
    public ResponseEntity<AuthResponse> authRefreshPost(RefreshTokenRequest refreshTokenRequest) {
        logger.info("Refresh Request: {}", refreshTokenRequest);
        return ResponseEntity.ok(authService.refresh(refreshTokenRequest.getRefreshToken()));
    }
}
