package com.pawsafe.repository;

import com.pawsafe.entity.Animal;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface AnimalRepository extends JpaRepository<Animal, Long> {
    List<Animal> findBySpecies(String species);
    List<Animal> findByStatus(String status);
    List<Animal> findByNameContainingIgnoreCase(String name);
}
