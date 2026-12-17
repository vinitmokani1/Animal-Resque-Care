package com.pawsafe.controller;

import com.pawsafe.entity.*;
import com.pawsafe.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

// ===== ANIMAL CONTROLLER =====
@RestController
@RequestMapping("/api/animals")
@CrossOrigin(origins = "*")
class AnimalController {

    @Autowired
    private AnimalRepository repo;

    @GetMapping
    public List<Animal> getAll() { return repo.findAll(); }

    @GetMapping("/{id}")
    public ResponseEntity<Animal> getById(@PathVariable Long id) {
        return repo.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Animal create(@RequestBody Animal animal) { return repo.save(animal); }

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
        return ResponseEntity.ok().build();
    }

    @GetMapping("/search")
    public List<Animal> search(@RequestParam String name) {
        return repo.findByNameContainingIgnoreCase(name);
    }

    @GetMapping("/status/{status}")
    public List<Animal> byStatus(@PathVariable String status) {
        return repo.findByStatus(status);
    }
}

// ===== RESCUE CONTROLLER =====
@RestController
@RequestMapping("/api/rescues")
@CrossOrigin(origins = "*")
class RescueController {

    @Autowired
    private RescueRepository repo;

    @Autowired
    private LocationLogRepository locationLogRepo;

    @GetMapping
    public List<Rescue> getAll() { return repo.findAll(); }

    @GetMapping("/{id}")
    public ResponseEntity<Rescue> getById(@PathVariable Long id) {
        return repo.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Rescue create(@RequestBody Rescue rescue) { return repo.save(rescue); }

    @PutMapping("/{id}")
    public ResponseEntity<Rescue> update(@PathVariable Long id, @RequestBody Rescue updated) {
        return repo.findById(id).map(r -> {
            r.setLocation(updated.getLocation());
            r.setAnimalType(updated.getAnimalType());
            r.setUrgency(updated.getUrgency());
            r.setVolunteer(updated.getVolunteer());
            r.setStatus(updated.getStatus());
            r.setNotes(updated.getNotes());
            r.setDate(updated.getDate());
            r.setReportedBy(updated.getReportedBy());
            r.setContactNumber(updated.getContactNumber());
            r.setGpsLat(updated.getGpsLat());
            r.setGpsLng(updated.getGpsLng());
            r.setLiveSharing(updated.getLiveSharing());
            r.setSource(updated.getSource());
            return ResponseEntity.ok(repo.save(r));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repo.existsById(id)) return ResponseEntity.notFound().build();
        repo.deleteById(id);
        return ResponseEntity.ok().build();
    }

    // ===== LOCATION TRACKING ENDPOINTS =====
    @PostMapping("/{id}/location")
    public ResponseEntity<LocationLog> postLocation(@PathVariable Long id, @RequestBody LocationLog log) {
        if (!repo.existsById(id)) return ResponseEntity.notFound().build();
        log.setRescueId(id);
        LocationLog saved = locationLogRepo.save(log);
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/{id}/location/latest")
    public ResponseEntity<LocationLog> getLatestLocation(@PathVariable Long id) {
        return locationLogRepo.findFirstByRescueIdOrderByTimestampDesc(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/{id}/location/history")
    public ResponseEntity<List<LocationLog>> getLocationHistory(@PathVariable Long id) {
        List<LocationLog> history = locationLogRepo.findByRescueIdOrderByTimestampAsc(id);
        return ResponseEntity.ok(history);
    }
}

// ===== MEDICAL CONTROLLER =====
@RestController
@RequestMapping("/api/medical")
@CrossOrigin(origins = "*")
class MedicalController {

    @Autowired
    private MedicalRecordRepository repo;

    @GetMapping
    public List<MedicalRecord> getAll() { return repo.findAll(); }

    @GetMapping("/{id}")
    public ResponseEntity<MedicalRecord> getById(@PathVariable Long id) {
        return repo.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public MedicalRecord create(@RequestBody MedicalRecord record) { return repo.save(record); }

    @PutMapping("/{id}")
    public ResponseEntity<MedicalRecord> update(@PathVariable Long id, @RequestBody MedicalRecord updated) {
        return repo.findById(id).map(m -> {
            m.setAnimal(updated.getAnimal());
            m.setSpecies(updated.getSpecies());
            m.setCondition(updated.getCondition());
            m.setTreatment(updated.getTreatment());
            m.setVet(updated.getVet());
            m.setDate(updated.getDate());
            m.setStatus(updated.getStatus());
            m.setNotes(updated.getNotes());
            return ResponseEntity.ok(repo.save(m));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repo.existsById(id)) return ResponseEntity.notFound().build();
        repo.deleteById(id);
        return ResponseEntity.ok().build();
    }
}

// ===== ADOPTION CONTROLLER =====
@RestController
@RequestMapping("/api/adoptions")
@CrossOrigin(origins = "*")
class AdoptionController {

    @Autowired
    private AdoptionRepository repo;

    @GetMapping
    public List<Adoption> getAll() { return repo.findAll(); }

    @GetMapping("/{id}")
    public ResponseEntity<Adoption> getById(@PathVariable Long id) {
        return repo.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Adoption create(@RequestBody Adoption adoption) { return repo.save(adoption); }

    @PutMapping("/{id}")
    public ResponseEntity<Adoption> update(@PathVariable Long id, @RequestBody Adoption updated) {
        return repo.findById(id).map(a -> {
            a.setApplicant(updated.getApplicant());
            a.setAnimal(updated.getAnimal());
            a.setContact(updated.getContact());
            a.setStatus(updated.getStatus());
            a.setAddress(updated.getAddress());
            a.setNotes(updated.getNotes());
            return ResponseEntity.ok(repo.save(a));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repo.existsById(id)) return ResponseEntity.notFound().build();
        repo.deleteById(id);
        return ResponseEntity.ok().build();
    }
}

// ===== VOLUNTEER CONTROLLER =====
@RestController
@RequestMapping("/api/volunteers")
@CrossOrigin(origins = "*")
class VolunteerController {

    @Autowired
    private VolunteerRepository repo;

    @GetMapping
    public List<Volunteer> getAll() { return repo.findAll(); }

    @GetMapping("/{id}")
    public ResponseEntity<Volunteer> getById(@PathVariable Long id) {
        return repo.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Volunteer create(@RequestBody Volunteer volunteer) { return repo.save(volunteer); }

    @PutMapping("/{id}")
    public ResponseEntity<Volunteer> update(@PathVariable Long id, @RequestBody Volunteer updated) {
        return repo.findById(id).map(v -> {
            v.setName(updated.getName());
            v.setRole(updated.getRole());
            v.setPhone(updated.getPhone());
            v.setEmail(updated.getEmail());
            v.setAvailability(updated.getAvailability());
            v.setStatus(updated.getStatus());
            return ResponseEntity.ok(repo.save(v));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repo.existsById(id)) return ResponseEntity.notFound().build();
        repo.deleteById(id);
        return ResponseEntity.ok().build();
    }
}

// ===== SYSTEM HEALTH & DEVELOPER CONTROLLER =====
@RestController
@RequestMapping("/api/health")
@CrossOrigin(origins = "*")
class SystemHealthController {

    @GetMapping
    public ResponseEntity<java.util.Map<String, Object>> getHealth() {
        java.util.Map<String, Object> status = new java.util.HashMap<>();
        status.put("status", "UP");
        status.put("service", "PawSafe Multi-Portal Engine");
        status.put("version", "2.5.0");
        status.put("timestamp", System.currentTimeMillis());
        status.put("database", "pawsafe_db ACTIVE");
        status.put("activePortals", java.util.List.of("CUSTOMER", "NGO", "DEVELOPER"));
        return ResponseEntity.ok(status);
    }
}

