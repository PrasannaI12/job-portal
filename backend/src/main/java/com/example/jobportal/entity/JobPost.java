package com.example.jobportal.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "job_posts")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class JobPost {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String title;
    @Column(columnDefinition = "TEXT")
    private String description;
    private List<String> requiredSkills;
    @Enumerated(EnumType.STRING)
    private EmploymentType employmentType;
    private String education;
    private Integer salary;
    private String location;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "company_id", nullable = false)
    private Company company;

    //New fields
    private String experience;
    private Integer opening;
    private List<String> rolesAndResponsibilities;
    private List<String> mustHave;
    private String role;
    private String industryType;
    private String department;
    private String roleCategory;
    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime createdAt;
}
