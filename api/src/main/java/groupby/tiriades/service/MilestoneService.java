package groupby.tiriades.service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Comparator;

import org.springframework.stereotype.Service;

import groupby.tiriades.dto.MilestoneRequestDTO;
import groupby.tiriades.dto.MilestoneResponseDTO;
import groupby.tiriades.mapper.MilestoneMapper;
import groupby.tiriades.model.Milestone;
import groupby.tiriades.repository.MilestoneRepository;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class MilestoneService {

    private final MilestoneRepository repository;

    public MilestoneResponseDTO upsertToday(MilestoneRequestDTO dto) {
        LocalDate today = LocalDate.now();
        Milestone milestone = repository.findByDate(today)
                .orElseGet(() -> Milestone.builder().date(today).build());

        List<String> training = normalizeList(dto.getTraining());
        List<String> medication = normalizeList(dto.getMedication());
        List<String> hobbies = normalizeList(dto.getHobbies());
        List<String> activities = normalizeList(dto.getActivities());
        Integer competitiveProgramming = normalizeCompetitiveProgramming(dto.getCompetitiveProgramming());
        LocalDateTime dateTime = normalizeDateTime(dto.getDateTime(), milestone.getDateTime());

        if (training != null) {
            milestone.setTraining(training);
        }

        if (medication != null) {
            milestone.setMedication(medication);
        }

        if (hobbies != null) {
            milestone.setHobbies(hobbies);
        }

        if (activities != null) {
            milestone.setActivities(activities);
        }

        if (competitiveProgramming != null) {
            milestone.setCompetitiveProgramming(competitiveProgramming);
        }

        if (dateTime != null) {
            milestone.setDateTime(dateTime);
        }

        milestone.setDate(today);
        Milestone saved = repository.save(milestone);
        return MilestoneMapper.toResponse(saved);
    }

    public MilestoneResponseDTO findToday() {
        LocalDate today = LocalDate.now();
        Milestone milestone = repository.findByDate(today)
                .orElseGet(() -> Milestone.builder().date(today).build());
        return MilestoneMapper.toResponse(milestone);
    }

    public List<MilestoneResponseDTO> findAll() {
        List<Milestone> milestones = repository.findAll();
        return milestones.stream()
                .sorted(Comparator.comparing(
                        this::resolveSortDate,
                        Comparator.nullsLast(Comparator.reverseOrder())))
                .map(MilestoneMapper::toResponse)
                .toList();
    }

    private LocalDateTime resolveSortDate(Milestone milestone) {
        if (milestone.getDateTime() != null) {
            return milestone.getDateTime();
        }

        if (milestone.getDate() != null) {
            return milestone.getDate().atStartOfDay();
        }

        return null;
    }

    public MilestoneResponseDTO update(String id, MilestoneRequestDTO dto) {
        Milestone milestone = repository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Milestone not found"));

        List<String> training = normalizeList(dto.getTraining());
        List<String> medication = normalizeList(dto.getMedication());
        List<String> hobbies = normalizeList(dto.getHobbies());
        List<String> activities = normalizeList(dto.getActivities());
        Integer competitiveProgramming = normalizeCompetitiveProgramming(dto.getCompetitiveProgramming());
        LocalDateTime dateTime = normalizeDateTime(dto.getDateTime(), milestone.getDateTime());

        if (training != null) {
            milestone.setTraining(training);
        }

        if (medication != null) {
            milestone.setMedication(medication);
        }

        if (hobbies != null) {
            milestone.setHobbies(hobbies);
        }

        if (activities != null) {
            milestone.setActivities(activities);
        }

        if (competitiveProgramming != null) {
            milestone.setCompetitiveProgramming(competitiveProgramming);
        }

        if (dateTime != null) {
            milestone.setDateTime(dateTime);
            milestone.setDate(dateTime.toLocalDate());
        }

        Milestone saved = repository.save(milestone);
        return MilestoneMapper.toResponse(saved);
    }

    private List<String> normalizeList(List<String> values) {
        if (values == null) {
            return null;
        }

        List<String> sanitized = values.stream()
                .filter(item -> item != null && !item.trim().isEmpty())
                .toList();

        return sanitized.isEmpty() ? null : sanitized;
    }

    private Integer normalizeCompetitiveProgramming(Integer value) {
        if (value == null || value <= 0) {
            return null;
        }

        return value;
    }

    private LocalDateTime normalizeDateTime(LocalDateTime candidate, LocalDateTime fallback) {
        if (candidate != null) {
            return candidate;
        }

        return fallback != null ? fallback : LocalDateTime.now();
    }
}
