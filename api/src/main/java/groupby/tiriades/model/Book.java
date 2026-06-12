package groupby.tiriades.model;

import java.util.ArrayList;
import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Builder
@AllArgsConstructor
@NoArgsConstructor
@Data
@Document(collection = "TbBook")
public class Book {

    @Id
    private String id;

    @Field("ttl")
    private String title;

    @Field("aut")
    private String author;

    @Field("tp")
    private int totalPages;

    @Field("cmt")
    private String comment;

    @Field("qt")
    @Builder.Default
    private List<String> quotes = new ArrayList<>();

    @Field("rp")
    @Builder.Default
    private List<ReadingProgress> readingProgress = new ArrayList<>();
}