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

import groupby.tiriades.dto.RemarkRequestDTO;
import groupby.tiriades.dto.RemarkResponseDTO;
import groupby.tiriades.service.RemarkService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/remarks")
@RequiredArgsConstructor
public class RemarkController {

    private final RemarkService service;

    @PostMapping
    public ResponseEntity<RemarkResponseDTO> create(@RequestBody @Valid RemarkRequestDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(dto));
    }

    @GetMapping
    public ResponseEntity<List<RemarkResponseDTO>> findAll() {
        return ResponseEntity.ok(service.findAll());
    }

    @GetMapping("/{remarkId}")
    public ResponseEntity<RemarkResponseDTO> findById(@PathVariable String remarkId) {
        return ResponseEntity.ok(service.findById(remarkId));
    }

    @PutMapping("/{remarkId}")
    public ResponseEntity<RemarkResponseDTO> update(@PathVariable String remarkId,
                                                    @RequestBody @Valid RemarkRequestDTO dto) {
        return ResponseEntity.ok(service.update(remarkId, dto));
    }
}

