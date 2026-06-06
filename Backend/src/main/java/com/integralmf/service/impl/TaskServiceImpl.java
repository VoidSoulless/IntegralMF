package com.integralmf.service.impl;

import com.integralmf.dto.TaskRequest;
import com.integralmf.model.Task;
import com.integralmf.repository.TaskRepository;
import com.integralmf.service.TaskService;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@Service
public class TaskServiceImpl implements TaskService {

    private final TaskRepository taskRepository;

    public TaskServiceImpl(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    @Override
    public Mono<Task> create(TaskRequest request) {
        return taskRepository.save(toEntity(request));
    }

    @Override
    public Flux<Task> findAll() {
        return taskRepository.findAll();
    }

    @Override
    public Mono<Task> findById(Long id) {
        return taskRepository.findById(id);
    }

    @Override
    public Mono<Task> update(Long id, TaskRequest request) {
        return taskRepository.findById(id)
                .flatMap(existing -> {
                    existing.setTitle(request.getTitle());
                    existing.setDescription(request.getDescription());
                    existing.setStatus(request.getStatus());
                    existing.setProjectId(request.getProjectId());
                    existing.setAssignedUserId(request.getAssignedUserId());
                    return taskRepository.save(existing);
                });
    }

    @Override
    public Mono<Void> delete(Long id) {
        return taskRepository.deleteById(id);
    }

    private Task toEntity(TaskRequest request) {
        Task task = new Task();
        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        task.setStatus(request.getStatus());
        task.setProjectId(request.getProjectId());
        task.setAssignedUserId(request.getAssignedUserId());
        return task;
    }
}
