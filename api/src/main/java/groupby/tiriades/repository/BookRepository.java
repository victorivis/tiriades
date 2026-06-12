package groupby.tiriades.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import groupby.tiriades.model.Book;

@Repository
public interface BookRepository extends MongoRepository<Book, String>{
    
}
