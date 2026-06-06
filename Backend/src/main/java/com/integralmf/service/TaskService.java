package com.integralmf.service;

import com.integralmf.dto.TaskRequest;
import com.integralmf.model.Task;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

public interface TaskService {

    Mono<Task> create(TaskRequest request);

    Flux<Task> findAll();

    Mono<Task> findById(Long id);

    Mono<Task> update(Long id, TaskRequest request);

    Mono<Void> delete(Long id);
}
