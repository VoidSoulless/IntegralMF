package com.integralmf.controller;

import com.integralmf.dto.ProjectRequest;
import com.integralmf.model.Project;
import com.integralmf.service.ProjectService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@RestController
@RequestMapping("/api/projects")
public class ProjectController {

    private final ProjectService projectService;

    public ProjectController(ProjectService projectService) {
        this.projectService = projectService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Mono<Project> create(@Valid @RequestBody Mono<ProjectRequest> request) {
        return request.flatMap(projectService::create);
    }

    @GetMapping
    public Flux<Project> findAll() {
        return projectService.findAll();
    }

    @GetMapping("/{id}")
    public Mono<Project> findById(@PathVariable Long id) {
        return projectService.findById(id);
    }

    @PutMapping("/{id}")
    public Mono<Project> update(@PathVariable Long id, @Valid @RequestBody Mono<ProjectRequest> request) {
        return request.flatMap(body -> projectService.update(id, body));
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public Mono<Void> delete(@PathVariable Long id) {
        return projectService.delete(id);
    }
}
