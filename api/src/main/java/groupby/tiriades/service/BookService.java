package groupby.tiriades.service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import groupby.tiriades.dto.BookRequestDTO;
import groupby.tiriades.dto.BookResponseDTO;
import groupby.tiriades.dto.QuoteRequestDTO;
import groupby.tiriades.mapper.BookMapper;
import groupby.tiriades.model.Book;
import groupby.tiriades.model.ReadingProgress;
import groupby.tiriades.repository.BookRepository;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class BookService {

    private final BookRepository repository;

    public List<BookResponseDTO> findAll() {
        return repository.findAll()
                .stream()
                .map(BookMapper::toResponse)
                .toList();
    }

    public BookResponseDTO findById(String id) {
        Book book = findBookOrThrow(id);
        return BookMapper.toResponse(book);
    }

    public BookResponseDTO create(BookRequestDTO dto) {
        Book book = BookMapper.toEntity(dto);
        return BookMapper.toResponse(repository.save(book));
    }

    public BookResponseDTO update(String id, BookRequestDTO dto) {
        Book book = findBookOrThrow(id);
        BookMapper.updateEntity(book, dto);
        return BookMapper.toResponse(repository.save(book));
    }

    public BookResponseDTO addQuote(String id, QuoteRequestDTO dto){
        Book book = findBookOrThrow(id);

        if (book.getQuotes() == null) {
            book.setQuotes(new ArrayList<>());
        }

        book.getQuotes().add(dto.getText());
        return BookMapper.toResponse(repository.save(book));
    }

    public BookResponseDTO updateCurrentPage(String id, int currentPage){
        Book book = findBookOrThrow(id);

        if(currentPage<0 || currentPage>book.getTotalPages()){
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST, "Invalid page request. Page must be between: [0," + book.getTotalPages() + "]");
        }

        if (book.getReadingProgress() == null) {
            book.setReadingProgress(new ArrayList<>());
        }

        book.getReadingProgress().add(
            ReadingProgress.builder()
                .page(currentPage)
                .updatedAt(LocalDateTime.now())
                .build()
        );

        return BookMapper.toResponse(repository.save(book));
    }

    public void delete(String id) {
        findBookOrThrow(id);
        repository.deleteById(id);
    }

    private Book findBookOrThrow(String id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND, "Book not found: " + id));
    }
}