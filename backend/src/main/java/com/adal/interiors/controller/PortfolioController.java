package com.adal.interiors.controller;

import com.adal.interiors.dto.ShowroomInfoDto;
import com.adal.interiors.dto.SiteSummaryDto;
import com.adal.interiors.model.MaterialSample;
import com.adal.interiors.model.Project;
import com.adal.interiors.model.RoomCategory;
import com.adal.interiors.model.Testimonial;
import com.adal.interiors.service.PortfolioService;
import com.adal.interiors.service.ShowroomService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class PortfolioController {

    private final PortfolioService portfolioService;
    private final ShowroomService showroomService;

    public PortfolioController(PortfolioService portfolioService, ShowroomService showroomService) {
        this.portfolioService = portfolioService;
        this.showroomService = showroomService;
    }

    @GetMapping("/projects")
    public List<Project> listProjects(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String q,
            @RequestParam(required = false) Boolean featured) {
        return portfolioService.getProjects(category, q, featured);
    }

    @GetMapping("/projects/{id}")
    public ResponseEntity<Project> getProject(@PathVariable Long id) {
        return portfolioService.getProjectById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/categories")
    public List<RoomCategory> listCategories() {
        return portfolioService.getCategories();
    }

    @GetMapping("/materials")
    public List<MaterialSample> listMaterials() {
        return portfolioService.getMaterials();
    }

    @GetMapping("/testimonials")
    public List<Testimonial> listTestimonials() {
        return portfolioService.getTestimonials();
    }

    @GetMapping("/showroom")
    public ShowroomInfoDto getShowroom() {
        return showroomService.getShowroomInfo();
    }

    @GetMapping("/summary")
    public SiteSummaryDto getSummary() {
        return new SiteSummaryDto(
                portfolioService.countProjects(),
                portfolioService.countCategories(),
                portfolioService.countTestimonials(),
                "10-Year",
                "45 Days",
                "FREE"
        );
    }
}
