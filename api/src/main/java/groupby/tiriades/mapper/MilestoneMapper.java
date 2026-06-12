package groupby.tiriades.mapper;

import groupby.tiriades.dto.MilestoneResponseDTO;
import groupby.tiriades.model.Milestone;

public class MilestoneMapper {

    private MilestoneMapper() {}

    public static MilestoneResponseDTO toResponse(Milestone milestone) {
        return MilestoneResponseDTO.builder()
                .id(milestone.getId())
                .date(milestone.getDate())
                .dateTime(milestone.getDateTime())
                .training(milestone.getTraining())
                .medication(milestone.getMedication())
                .competitiveProgramming(milestone.getCompetitiveProgramming())
                .hobbies(milestone.getHobbies())
                .activities(milestone.getActivities())
                .build();
    }
}
