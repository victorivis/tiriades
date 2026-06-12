package groupby.tiriades.model;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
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
@Document(collection = "TbMilestone")
public class Milestone {

    @Id
    private String id;

    @Indexed(unique = true)
    @Field("dt")
    private LocalDate date;

    @Field("dtm")
    private LocalDateTime dateTime;

    @Field("tr")
    private List<String> training;

    @Field("md")
    private List<String> medication;

    @Field("cp")
    private Integer competitiveProgramming;

    @Field("hb")
    private List<String> hobbies;

    @Field("ac")
    private List<String> activities;
}
