package groupby.tiriades.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import groupby.tiriades.model.Annotation;

@Repository
public interface AnnotationRepository extends MongoRepository<Annotation, String> {
}

