package groupby.tiriades.model;

import java.time.LocalDateTime;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Field;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.experimental.SuperBuilder;

@Getter
@Setter
@SuperBuilder
@NoArgsConstructor
@AllArgsConstructor
public abstract class AbstractTextEntry {

    @Id
    @Field("id")
    private String id;

    @Field("txt")
    private String text;

    @Field("crt")
    private LocalDateTime createdAt;
}

