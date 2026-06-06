package com.integralmf.service;

import com.integralmf.model.User;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

public interface UserService {

    Mono<User> create(User user);

    Flux<User> findAll();

    Mono<User> findById(Long id);

    Mono<User> update(Long id, User user);

    Mono<Void> delete(Long id);
}
