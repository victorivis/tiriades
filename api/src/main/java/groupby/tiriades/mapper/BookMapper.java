package groupby.tiriades.mapper;

import java.util.ArrayList;
import java.util.List;

import groupby.tiriades.dto.BookRequestDTO;
import groupby.tiriades.dto.BookResponseDTO;
import groupby.tiriades.dto.ReadingProgressDTO;
import groupby.tiriades.model.Book;
import groupby.tiriades.model.ReadingProgress;

public class BookMapper {

    private BookMapper() {}

    public static Book toEntity(BookRequestDTO dto) {
        return Book.builder()
                .title(dto.getTitle())
                .author(dto.getAuthor())
                .totalPages(dto.getTotalPages())
                .comment(dto.getComment())
                .quotes(dto.getQuotes())
                .build();
    }

    public static BookResponseDTO toResponse(Book book) {
        int currentPage = 0;
        List<ReadingProgressDTO> rpDtos = new ArrayList<>();

        if (book.getReadingProgress() != null && !book.getReadingProgress().isEmpty()) {
            List<ReadingProgress> rp = book.getReadingProgress();
            currentPage = rp.get(rp.size() - 1).getPage();
            rpDtos = rp.stream()
                    .map(p -> ReadingProgressDTO.builder()
                            .page(p.getPage())
                            .updatedAt(p.getUpdatedAt())
                            .build())
                    .toList();
        }

        return BookResponseDTO.builder()
                .id(book.getId())
                .title(book.getTitle())
                .author(book.getAuthor())
                .totalPages(book.getTotalPages())
                .currentPage(currentPage)
                .comment(book.getComment())
                .quotes(book.getQuotes() == null ? new ArrayList<>() : book.getQuotes())
                .readingProgress(rpDtos)
                .readPercentage(book.getTotalPages() == 0 ? 0 : (double) currentPage / book.getTotalPages())
                .build();
    }

    public static void updateEntity(Book book, BookRequestDTO dto) {
        book.setTitle(dto.getTitle());
        book.setAuthor(dto.getAuthor());
        book.setTotalPages(dto.getTotalPages());
        book.setComment(dto.getComment());
        book.setQuotes(dto.getQuotes());
    }
}