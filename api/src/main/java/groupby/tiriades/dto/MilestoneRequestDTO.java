package groupby.tiriades.dto;

import java.time.LocalDateTime;
import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class MilestoneRequestDTO {
    private List<String> training;
    private List<String> medication;
    private Integer competitiveProgramming;
    private List<String> hobbies;
    private List<String> activities;
    private LocalDateTime dateTime;
}
