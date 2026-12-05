package com.example.jobportal.dto;

import jakarta.persistence.Column;
import jakarta.validation.constraints.NotBlank;

import java.util.List;

public record CompanyCreationDto(
        @NotBlank(message = "Company name is required")
        String companyName,
        String companyOverview,
        String headquarters,
        String website,
        int employees,
        @Column(name = "address")
        String location,
        String logoUrl,
        Double rating,
        Integer reviewCount,
        String addDesc,
        String bannerUrl,
        String tagLine,
        List<String> tags,
        String followers,
        int founded,
        String videoId
) {
}
