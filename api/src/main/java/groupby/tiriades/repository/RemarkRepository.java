package groupby.tiriades.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import groupby.tiriades.model.Remark;

@Repository
public interface RemarkRepository extends MongoRepository<Remark, String> {
}

