package com.pawsafe.controller;

import com.pawsafe.entity.Animal;
import com.pawsafe.repository.AnimalRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Animal REST Controller
 * Handles CRUD for /api/animals
 * Access: GET (all), POST/PUT/DELETE (NGO/Operator only via security config)
 */
@RestController
@RequestMapping("/api/animals")
@CrossOrigin(origins = "*")
public class AnimalController {

    @Autowired
    private AnimalRepository repo;

    @GetMapping
    public List<Animal> getAll() {
        return repo.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Animal> getById(@PathVariable Long id) {
        return repo.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/search")
    public List<Animal> search(@RequestParam String name) {
        return repo.findByNameContainingIgnoreCase(name);
    }

    @GetMapping("/status/{status}")
    public List<Animal> byStatus(@PathVariable String status) {
        return repo.findByStatus(status);
    }

    @PostMapping
    public Animal create(@RequestBody Animal animal) {
        return repo.save(animal);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Animal> update(@PathVariable Long id, @RequestBody Animal updated) {
        return repo.findById(id).map(a -> {
            a.setName(updated.getName());
            a.setSpecies(updated.getSpecies());
            a.setBreed(updated.getBreed());
            a.setAge(updated.getAge());
            a.setGender(updated.getGender());
            a.setStatus(updated.getStatus());
            a.setLocation(updated.getLocation());
            a.setDescription(updated.getDescription());
            a.setRescueDate(updated.getRescueDate());
            a.setWeight(updated.getWeight());
            return ResponseEntity.ok(repo.save(a));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repo.existsById(id)) return ResponseEntity.notFound().build();
        repo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
