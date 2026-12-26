package com.adal.interiors.service;

import com.adal.interiors.model.MaterialSample;
import com.adal.interiors.model.Project;
import com.adal.interiors.model.RoomCategory;
import com.adal.interiors.model.Testimonial;
import com.adal.interiors.repository.MaterialSampleRepository;
import com.adal.interiors.repository.ProjectRepository;
import com.adal.interiors.repository.RoomCategoryRepository;
import com.adal.interiors.repository.TestimonialRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Locale;
import java.util.Optional;

@Service
public class PortfolioService {

    private final ProjectRepository projectRepository;
    private final RoomCategoryRepository categoryRepository;
    private final TestimonialRepository testimonialRepository;
    private final MaterialSampleRepository materialRepository;

    public PortfolioService(ProjectRepository projectRepository,
                            RoomCategoryRepository categoryRepository,
                            TestimonialRepository testimonialRepository,
                            MaterialSampleRepository materialRepository) {
        this.projectRepository = projectRepository;
        this.categoryRepository = categoryRepository;
        this.testimonialRepository = testimonialRepository;
        this.materialRepository = materialRepository;
    }

    public List<Project> getProjects(String category, String query, Boolean featured) {
        List<Project> base;
        if (Boolean.TRUE.equals(featured)) {
            base = projectRepository.findByFeaturedTrueOrderByIdAsc();
        } else if (category != null && !category.isBlank() && !category.equalsIgnoreCase("all")) {
            base = projectRepository.findByCategoryIgnoreCaseOrderByFeaturedDescIdDesc(category.trim());
        } else {
            base = projectRepository.findAllByOrderByFeaturedDescIdAsc();
        }

        if (query == null || query.isBlank()) {
            return base;
        }
        String needle = query.toLowerCase(Locale.ROOT).trim();
        return base.stream()
                .filter(p -> p.getTitle().toLowerCase(Locale.ROOT).contains(needle)
                        || p.getStyle().toLowerCase(Locale.ROOT).contains(needle)
                        || p.getLocation().toLowerCase(Locale.ROOT).contains(needle)
                        || p.getCategory().toLowerCase(Locale.ROOT).contains(needle)
                        || (p.getSummary() != null && p.getSummary().toLowerCase(Locale.ROOT).contains(needle)))
                .toList();
    }

    public Optional<Project> getProjectById(Long id) {
        return projectRepository.findById(id);
    }

    public List<RoomCategory> getCategories() {
        return categoryRepository.findAllByOrderByDisplayOrderAsc();
    }

    public List<Testimonial> getTestimonials() {
        return testimonialRepository.findAll();
    }

    public List<MaterialSample> getMaterials() {
        return materialRepository.findAll();
    }

    public long countProjects() {
        return projectRepository.count();
    }

    public long countCategories() {
        return categoryRepository.count();
    }

    public long countTestimonials() {
        return testimonialRepository.count();
    }
}
