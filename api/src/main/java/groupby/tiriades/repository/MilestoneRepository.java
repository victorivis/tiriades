package groupby.tiriades.repository;

import java.time.LocalDate;
import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import groupby.tiriades.model.Milestone;

@Repository
public interface MilestoneRepository extends MongoRepository<Milestone, String> {
    Optional<Milestone> findByDate(LocalDate date);
}

