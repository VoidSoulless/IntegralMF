package com.integralmf.controller;

import com.integralmf.dto.LoginRequest;
import com.integralmf.dto.LoginResponse;
import com.integralmf.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import reactor.core.publisher.Mono;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public Mono<LoginResponse> login(@Valid @RequestBody Mono<LoginRequest> request) {
        return request.flatMap(authService::login);
    }
}
