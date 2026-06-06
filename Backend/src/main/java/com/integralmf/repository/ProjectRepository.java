package com.integralmf.repository;

import com.integralmf.model.Project;
import org.springframework.data.repository.reactive.ReactiveCrudRepository;
import reactor.core.publisher.Flux;

public interface ProjectRepository extends ReactiveCrudRepository<Project, Long> {

    Flux<Project> findByOwnerId(Long ownerId);
}
