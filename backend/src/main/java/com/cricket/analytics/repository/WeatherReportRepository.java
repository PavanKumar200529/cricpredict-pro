package com.cricket.analytics.repository;

import com.cricket.analytics.model.WeatherReport;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface WeatherReportRepository extends JpaRepository<WeatherReport, Long> {
    Optional<WeatherReport> findFirstByCityOrderByTimestampDesc(String city);
}
