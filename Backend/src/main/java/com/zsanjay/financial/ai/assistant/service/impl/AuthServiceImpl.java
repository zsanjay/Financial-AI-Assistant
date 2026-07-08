package com.zsanjay.financial.ai.assistant.service.impl;

import com.zsanjay.financial.ai.assistant.auth.JwtProperties;
import com.zsanjay.financial.ai.assistant.auth.RefreshTokenStore;
import com.zsanjay.financial.ai.assistant.entity.Customer;
import com.zsanjay.financial.ai.assistant.model.AuthResponse;
import com.zsanjay.financial.ai.assistant.model.LoginRequest;
import com.zsanjay.financial.ai.assistant.repository.CustomerRepository;
import com.zsanjay.financial.ai.assistant.service.AuthService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.UUID;

@Service
public class AuthServiceImpl implements AuthService {

    private final Logger logger = LoggerFactory.getLogger(AuthServiceImpl.class);

    private final CustomerRepository customerRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtEncoder jwtEncoder;
    private final JwtProperties jwtProperties;
    private final RefreshTokenStore refreshTokenStore;

    public AuthServiceImpl(CustomerRepository customerRepository,
                           PasswordEncoder passwordEncoder, JwtEncoder encoder,
                           RefreshTokenStore refreshTokenStore, JwtProperties jwtProperties) {
        this.customerRepository = customerRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtEncoder = encoder;
        this.refreshTokenStore = refreshTokenStore;
        this.jwtProperties = jwtProperties;
    }

    @Override
    public AuthResponse login(LoginRequest loginRequest) {
        logger.info("login request: {}", loginRequest);
        Customer user = customerRepository.findByEmail(loginRequest.getEmail())
                .orElseThrow(() -> new IllegalArgumentException("Invalid credentials"));

        if (!passwordEncoder.matches(loginRequest.getPassword(), user.getPassword())) {
            throw new IllegalArgumentException("Invalid credentials");
        }

        return issueTokens(user);
    }

    @Override
    public AuthResponse refresh(String refreshToken) {
        logger.info("refresh token: {}", refreshToken);
        UUID customerId = refreshTokenStore.validate(refreshToken);

        Customer customer = customerRepository.findById(customerId)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        refreshTokenStore.revoke(refreshToken);
        return issueTokens(customer);
    }

    private AuthResponse issueTokens(Customer user) {
        Instant now = Instant.now();

        JwtClaimsSet accessClaims = JwtClaimsSet.builder()
                .issuer("financial-ai-assistant")
                .subject(user.getId().toString())
                .issuedAt(now)
                .expiresAt(now.plusSeconds(jwtProperties.getAccessTtlSeconds()))
                .claim("email", user.getEmail())
                .claim("caseId", user.getCaseId().toString())
                .build();

        String accessToken = jwtEncoder.encode(
                JwtEncoderParameters.from(
                        JwsHeader.with(MacAlgorithm.HS256).type("JWT").build(),
                        accessClaims
                )
        ).getTokenValue();

        String refreshToken = refreshTokenStore.issue(user.getId(), jwtProperties.getRefreshTtlSeconds());

        return new AuthResponse()
                .accessToken(accessToken)
                .refreshToken(refreshToken)
                .tokenType("Bearer")
                .expiresIn((int) jwtProperties.getAccessTtlSeconds());
    }
}
