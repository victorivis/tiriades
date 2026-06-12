package groupby.tiriades.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import groupby.tiriades.dto.AnnotationRequestDTO;
import groupby.tiriades.dto.AnnotationResponseDTO;
import groupby.tiriades.service.AnnotationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/annotations")
@RequiredArgsConstructor
public class AnnotationController {

    private final AnnotationService service;

    @PostMapping
    public ResponseEntity<AnnotationResponseDTO> create(@RequestBody @Valid AnnotationRequestDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(dto));
    }

    @GetMapping
    public ResponseEntity<List<AnnotationResponseDTO>> findAll() {
        return ResponseEntity.ok(service.findAll());
    }

    @GetMapping("/{annotationId}")
    public ResponseEntity<AnnotationResponseDTO> findById(@PathVariable String annotationId) {
        return ResponseEntity.ok(service.findById(annotationId));
    }

    @PutMapping("/{annotationId}")
    public ResponseEntity<AnnotationResponseDTO> update(@PathVariable String annotationId,
                                                        @RequestBody @Valid AnnotationRequestDTO dto) {
        return ResponseEntity.ok(service.update(annotationId, dto));
    }
}

