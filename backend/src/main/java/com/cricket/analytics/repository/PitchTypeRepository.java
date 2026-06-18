package com.cricket.analytics.repository;

import com.cricket.analytics.model.PitchType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface PitchTypeRepository extends JpaRepository<PitchType, Long> {
    Optional<PitchType> findByName(String name);
}
