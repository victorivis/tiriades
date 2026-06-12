package groupby.tiriades.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.Comparator;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import groupby.tiriades.dto.RemarkRequestDTO;
import groupby.tiriades.dto.RemarkResponseDTO;
import groupby.tiriades.mapper.RemarkMapper;
import groupby.tiriades.model.Remark;
import groupby.tiriades.repository.RemarkRepository;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class RemarkService {

    private final RemarkRepository repository;

    public List<RemarkResponseDTO> findAll() {
        return repository.findAll()
                .stream()
                .sorted(Comparator.comparing(
                        Remark::getCreatedAt,
                        Comparator.nullsLast(Comparator.reverseOrder())))
                .map(RemarkMapper::toResponse)
                .toList();
    }

    public RemarkResponseDTO findById(String id) {
        return RemarkMapper.toResponse(findRemarkOrThrow(id));
    }

    public RemarkResponseDTO create(RemarkRequestDTO dto) {
        Remark remark = RemarkMapper.toEntity(dto);
        remark.setId(UUID.randomUUID().toString());
        if (remark.getCreatedAt() == null) {
            remark.setCreatedAt(LocalDateTime.now());
        }
        return RemarkMapper.toResponse(repository.save(remark));
    }

    public RemarkResponseDTO update(String id, RemarkRequestDTO dto) {
        Remark remark = findRemarkOrThrow(id);
        RemarkMapper.updateEntity(remark, dto);
        return RemarkMapper.toResponse(repository.save(remark));
    }

    private Remark findRemarkOrThrow(String id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Remark not found: " + id));
    }
}
