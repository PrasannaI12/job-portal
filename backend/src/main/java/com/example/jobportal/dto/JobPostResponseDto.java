package com.example.jobportal.dto;

import com.example.jobportal.entity.EmploymentType;

import java.time.LocalDateTime;
import java.util.List;

public record JobPostResponseDto(
        Long id,
        String title,
        String description,
        List<String> requiredSkills,
        EmploymentType employmentType,
        String education,
        Integer salary,
        String location,
        String experience,
        Integer openings,
        List<String> rolesAndResponsibilities,
        List<String> mustHave,
        String role,
        String industryType,
        String department,
        String roleCategory,
        LocalDateTime createdAt,
        long applicantCount,

        //Company Details
        Long companyId,
        String companyName,
        String companyLogoUrl,
        Double companyRating,
        Integer companyReviewCount,
        String companyInfo,
        String companyAddress
) {
}
