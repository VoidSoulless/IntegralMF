package com.integralmf.service;

import com.integralmf.dto.ProjectRequest;
import com.integralmf.model.Project;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

public interface ProjectService {

    Mono<Project> create(ProjectRequest request);

    Flux<Project> findAll();

    Mono<Project> findById(Long id);

    Mono<Project> update(Long id, ProjectRequest request);

    Mono<Void> delete(Long id);
}
