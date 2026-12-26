package com.adal.interiors.repository;

import com.adal.interiors.model.Project;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface ProjectRepository extends JpaRepository<Project, Long> {
    List<Project> findByCategoryIgnoreCaseOrderByFeaturedDescIdDesc(String category);
    List<Project> findByFeaturedTrueOrderByIdAsc();
    List<Project> findAllByOrderByFeaturedDescIdAsc();
    Optional<Project> findBySlug(String slug);
}
