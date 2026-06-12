package groupby.tiriades.dto;

import java.util.ArrayList;
import java.util.List;
import groupby.tiriades.dto.ReadingProgressDTO;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class BookResponseDTO {

    private String id;
    private String title;
    private String author;
    private int totalPages;
    private int currentPage;
    private String comment;
    private double readPercentage;


    @Builder.Default
    private List<String> quotes = new ArrayList<>();

    @Builder.Default
    private List<ReadingProgressDTO> readingProgress = new ArrayList<>();
}