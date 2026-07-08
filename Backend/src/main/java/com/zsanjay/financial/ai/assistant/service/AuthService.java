package com.zsanjay.financial.ai.assistant.service;

import com.zsanjay.financial.ai.assistant.model.AuthResponse;
import com.zsanjay.financial.ai.assistant.model.LoginRequest;

public interface AuthService {
    AuthResponse login(LoginRequest loginRequest);

    AuthResponse refresh(String refreshToken);
}
