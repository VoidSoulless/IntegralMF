package com.integralmf.service.impl;

import com.integralmf.dto.ProjectRequest;
import com.integralmf.model.Project;
import com.integralmf.repository.ProjectRepository;
import com.integralmf.service.ProjectService;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@Service
public class ProjectServiceImpl implements ProjectService {

    private final ProjectRepository projectRepository;

    public ProjectServiceImpl(ProjectRepository projectRepository) {
        this.projectRepository = projectRepository;
    }

    @Override
    public Mono<Project> create(ProjectRequest request) {
        return projectRepository.save(toEntity(request));
    }

    @Override
    public Flux<Project> findAll() {
        return projectRepository.findAll();
    }

    @Override
    public Mono<Project> findById(Long id) {
        return projectRepository.findById(id);
    }

    @Override
    public Mono<Project> update(Long id, ProjectRequest request) {
        return projectRepository.findById(id)
                .flatMap(existing -> {
                    existing.setName(request.getName());
                    existing.setDescription(request.getDescription());
                    existing.setOwnerId(request.getOwnerId());
                    return projectRepository.save(existing);
                });
    }

    @Override
    public Mono<Void> delete(Long id) {
        return projectRepository.deleteById(id);
    }

    private Project toEntity(ProjectRequest request) {
        Project project = new Project();
        project.setName(request.getName());
        project.setDescription(request.getDescription());
        project.setOwnerId(request.getOwnerId());
        return project;
    }
}
