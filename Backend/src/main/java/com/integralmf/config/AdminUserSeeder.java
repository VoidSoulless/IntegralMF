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

    private static final Logger log = LoggerFactory.getLogger(AdminUserSeeder.class);

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AdminUserSeeder(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @EventListener(ApplicationReadyEvent.class)
    public void seedDefaultAdmin() {
        userRepository.count()
                .flatMap(count -> {
                    if (count > 0) {
                        return Mono.empty();
                    }

                    User admin = new User();
                    admin.setUsername("admin");
                    admin.setEmail("admin@integralmf.com");
                    admin.setPassword(passwordEncoder.encode("admin123"));
                    admin.setRole("ADMIN");

                    return userRepository.save(admin)
                            .doOnSuccess(user -> log.info(
                                    "Default admin user created (username: admin, password: admin123)"));
                })
                .subscribe();
    }
}
