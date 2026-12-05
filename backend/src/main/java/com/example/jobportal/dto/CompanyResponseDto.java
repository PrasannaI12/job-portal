package com.example.jobportal.dto;

import java.util.List;

public record CompanyResponseDto(
        Long id,
        String companyName,
        String companyOverview,
        String headquarters,
        String website,
        int employees,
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
