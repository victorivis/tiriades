package groupby.tiriades.mapper;

import groupby.tiriades.dto.RemarkRequestDTO;
import groupby.tiriades.dto.RemarkResponseDTO;
import groupby.tiriades.model.Remark;

public class RemarkMapper {

    private RemarkMapper() {}

    public static Remark toEntity(RemarkRequestDTO dto) {
        return Remark.builder()
                .text(dto.getText())
                .createdAt(dto.getCreatedAt())
                .build();
    }

    public static void updateEntity(Remark remark, RemarkRequestDTO dto) {
        remark.setText(dto.getText());
        if (dto.getCreatedAt() != null) {
            remark.setCreatedAt(dto.getCreatedAt());
        }
    }

    public static RemarkResponseDTO toResponse(Remark remark) {
        return RemarkResponseDTO.builder()
                .id(remark.getId())
                .text(remark.getText())
                .createdAt(remark.getCreatedAt())
                .build();
    }
}
