package groupby.tiriades.mapper;

import groupby.tiriades.dto.AnnotationResponseDTO;
import groupby.tiriades.dto.AnnotationRequestDTO;
import groupby.tiriades.model.Annotation;

public class AnnotationMapper {

    private AnnotationMapper() {}

    public static Annotation toEntity(AnnotationRequestDTO dto) {
        return Annotation.builder()
                .text(dto.getText())
                .createdAt(dto.getCreatedAt())
                .build();
    }

    public static void updateEntity(Annotation annotation, AnnotationRequestDTO dto) {
        annotation.setText(dto.getText());
        if (dto.getCreatedAt() != null) {
            annotation.setCreatedAt(dto.getCreatedAt());
        }
    }

    public static AnnotationResponseDTO toResponse(Annotation annotation) {
        return AnnotationResponseDTO.builder()
                .id(annotation.getId())
                .text(annotation.getText())
                .createdAt(annotation.getCreatedAt())
                .build();
    }
}
