package groupby.tiriades.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.Comparator;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import groupby.tiriades.dto.AnnotationRequestDTO;
import groupby.tiriades.dto.AnnotationResponseDTO;
import groupby.tiriades.mapper.AnnotationMapper;
import groupby.tiriades.model.Annotation;
import groupby.tiriades.repository.AnnotationRepository;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AnnotationService {

	private final AnnotationRepository repository;

	public List<AnnotationResponseDTO> findAll() {
		return repository.findAll()
				.stream()
				.sorted(Comparator.comparing(
						Annotation::getCreatedAt,
						Comparator.nullsLast(Comparator.reverseOrder())))
				.map(AnnotationMapper::toResponse)
				.toList();
	}

	public AnnotationResponseDTO findById(String id) {
		return AnnotationMapper.toResponse(findAnnotationOrThrow(id));
	}

	public AnnotationResponseDTO create(AnnotationRequestDTO dto) {
		Annotation annotation = AnnotationMapper.toEntity(dto);
		annotation.setId(UUID.randomUUID().toString());
		if (annotation.getCreatedAt() == null) {
			annotation.setCreatedAt(LocalDateTime.now());
		}
		return AnnotationMapper.toResponse(repository.save(annotation));
	}

	public AnnotationResponseDTO update(String id, AnnotationRequestDTO dto) {
		Annotation annotation = findAnnotationOrThrow(id);
		AnnotationMapper.updateEntity(annotation, dto);
		return AnnotationMapper.toResponse(repository.save(annotation));
	}

	private Annotation findAnnotationOrThrow(String id) {
		return repository.findById(id)
				.orElseThrow(() -> new ResponseStatusException(
						HttpStatus.NOT_FOUND, "Annotation not found: " + id));
	}
}
