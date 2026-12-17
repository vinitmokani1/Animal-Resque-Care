package com.pawsafe.repository;

import com.pawsafe.entity.LocationLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface LocationLogRepository extends JpaRepository<LocationLog, Long> {
    List<LocationLog> findByRescueIdOrderByTimestampAsc(Long rescueId);
    List<LocationLog> findByRescueIdOrderByTimestampDesc(Long rescueId);
    Optional<LocationLog> findFirstByRescueIdOrderByTimestampDesc(Long rescueId);
}
