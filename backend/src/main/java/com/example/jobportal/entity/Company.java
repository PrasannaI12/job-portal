package com.example.jobportal.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Entity
@Table(name = "companies")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Company {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String companyName;
    @Column(columnDefinition = "TEXT")
    private String companyOverview;
    private String headquarters;
    private String website;
    private int employees;
    @Column(name = "address")
    private String location;

    //New fields
    private String logoUrl;
    private Double rating;
    private Integer reviewCount;
    private String addDesc;
    private String bannerUrl;
    private String tagLine;
    private List<String> tags;
    private String followers;
    private int founded;
    private String videoId;
}
