package com.integralmf.config;

import com.integralmf.model.User;
import com.integralmf.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import reactor.core.publisher.Mono;

@Component
public class AdminUserSeeder {

    private static final String ADMIN_USERNAME = "admin";
    private static final String ADMIN_EMAIL = "admin@integralmf.com";
    private static final String ADMIN_PASSWORD = "admin123";
    private static final String ADMIN_ROLE = "ADMIN";

    private static final Logger log = LoggerFactory.getLogger(AdminUserSeeder.class);

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AdminUserSeeder(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @EventListener(ApplicationReadyEvent.class)
    public void ensureDefaultAdmin() {
        userRepository.findByUsername(ADMIN_USERNAME)
                .flatMap(existing -> {
                    String encoded = passwordEncoder.encode(ADMIN_PASSWORD);
                    if (passwordEncoder.matches(ADMIN_PASSWORD, existing.getPassword())) {
                        log.debug("Default admin user already configured");
                        return Mono.just(existing);
                    }
                    existing.setPassword(encoded);
                    existing.setEmail(ADMIN_EMAIL);
                    existing.setRole(ADMIN_ROLE);
                    return userRepository.save(existing)
                            .doOnSuccess(user -> log.info(
                                    "Default admin password reset (username: {}, password: {})",
                                    ADMIN_USERNAME,
                                    ADMIN_PASSWORD));
                })
                .switchIfEmpty(Mono.defer(() -> {
                    User admin = new User();
                    admin.setUsername(ADMIN_USERNAME);
                    admin.setEmail(ADMIN_EMAIL);
                    admin.setPassword(passwordEncoder.encode(ADMIN_PASSWORD));
                    admin.setRole(ADMIN_ROLE);
                    return userRepository.save(admin)
                            .doOnSuccess(user -> log.info(
                                    "Default admin user created (username: {}, password: {})",
                                    ADMIN_USERNAME,
                                    ADMIN_PASSWORD));
                }))
                .subscribe();
    }
}
