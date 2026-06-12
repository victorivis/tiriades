package groupby.tiriades.dto;

import java.util.ArrayList;
import java.util.List;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
// ...existing code...
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class BookRequestDTO {

    @NotBlank(message = "Title is required")
    private String title;

    @NotBlank(message = "Author is required")
    private String author;

    @Min(value = 1, message = "Total pages must be at least 1")
    private int totalPages;

    // currentPage removed: now recorded via readingProgress

    private String comment;

    @Builder.Default
    private List<String> quotes = new ArrayList<>();
}