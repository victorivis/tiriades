package groupby.tiriades.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;

import groupby.tiriades.dto.MilestoneRequestDTO;
import groupby.tiriades.dto.MilestoneResponseDTO;
import groupby.tiriades.service.MilestoneService;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/milestones")
@RequiredArgsConstructor
public class MilestoneController {

    private final MilestoneService service;

    @PostMapping("/today")
    public ResponseEntity<MilestoneResponseDTO> upsertToday(@RequestBody MilestoneRequestDTO dto) {
        return ResponseEntity.ok(service.upsertToday(dto));
    }

    @GetMapping("/today")
    public ResponseEntity<MilestoneResponseDTO> findToday() {
        return ResponseEntity.ok(service.findToday());
    }

    @GetMapping
    public ResponseEntity<List<MilestoneResponseDTO>> findAll() {
        return ResponseEntity.ok(service.findAll());
    }

    @PutMapping("/{id}")
    public ResponseEntity<MilestoneResponseDTO> update(@PathVariable String id, @RequestBody MilestoneRequestDTO dto) {
        return ResponseEntity.ok(service.update(id, dto));
    }
}
