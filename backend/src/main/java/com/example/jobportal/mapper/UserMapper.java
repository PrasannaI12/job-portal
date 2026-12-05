package com.example.jobportal.mapper;

import com.example.jobportal.dto.*;
import com.example.jobportal.entity.Company;
import com.example.jobportal.entity.JobApplication;
import com.example.jobportal.entity.JobPost;
import com.example.jobportal.entity.User;
import com.example.jobportal.repository.JobApplicationRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class UserMapper {
    private final PasswordEncoder passwordEncoder;
    private final JobApplicationRepository jobApplicationRepository;

    public UserMapper(PasswordEncoder passwordEncoder, JobApplicationRepository jobApplicationRepository) {
        this.passwordEncoder = passwordEncoder;
        this.jobApplicationRepository = jobApplicationRepository;
    }

    //Entity -> Response DTO (for returning to UI)
    public UserResponseDto toDto(User user, String token) {
        return new UserResponseDto(
                token,
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getMobileNumber(),
                user.getRole()
        );
    }

    //Request DTO -> Entity (for saving to DB)
    public User toEntity(UserCreationDto dto) {
        User user = new User();
        user.setFullName(dto.fullName());
        user.setEmail(dto.email());
        user.setPassword(passwordEncoder.encode(dto.password()));
        System.out.println("Bcrypt password: " + user.getPassword());
        user.setMobileNumber(dto.mobileNumber());
        user.setRole(dto.role());
        return user;
    }

    //Entity -> Response DTO (for returning to UI)
    public CompanyResponseDto toDto(Company company) {
        return new CompanyResponseDto(
                company.getId(),
                company.getCompanyName(),
                company.getCompanyOverview(),
                company.getHeadquarters(),
                company.getWebsite(),
                company.getEmployees(),
                company.getLocation(),
                company.getLogoUrl(),
                company.getRating(),
                company.getReviewCount(),
                company.getAddDesc(),
                company.getBannerUrl(),
                company.getTagLine(),
                company.getTags(),
                company.getFollowers(),
                company.getFounded(),
                company.getVideoId()
        );
    }

    //Request DTO -> Entity (for saving to DB)
    public Company toEntity(CompanyCreationDto dto) {
        Company company = new Company();
        company.setCompanyName(dto.companyName());
        company.setCompanyOverview(dto.companyOverview());
        company.setHeadquarters(dto.headquarters());
        company.setWebsite(dto.website());
        company.setEmployees(dto.employees());
        company.setLocation(dto.location());
        company.setLogoUrl(dto.logoUrl());
        company.setRating(dto.rating());
        company.setReviewCount(dto.reviewCount());
        company.setAddDesc(dto.addDesc());
        company.setBannerUrl(dto.bannerUrl());
        company.setTagLine(dto.tagLine());
        company.setTags(dto.tags());
        company.setFollowers(dto.followers());
        company.setFounded(dto.founded());
        company.setVideoId(dto.videoId());
        return company;
    }

    public JobPostResponseDto toDto(JobPost jobPost) {
        Company company = jobPost.getCompany();
        long applicantCount = jobApplicationRepository.countByJobPostId(jobPost.getId());

        return new JobPostResponseDto(
                jobPost.getId(),
                jobPost.getTitle(),
                jobPost.getDescription(),
                jobPost.getRequiredSkills(),
                jobPost.getEmploymentType(),
                jobPost.getEducation(),
                jobPost.getSalary(),
                jobPost.getLocation(),
                jobPost.getExperience(),
                jobPost.getOpening(),
                jobPost.getRolesAndResponsibilities(),
                jobPost.getMustHave(),
                jobPost.getRole(),
                jobPost.getIndustryType(),
                jobPost.getDepartment(),
                jobPost.getRoleCategory(),
                jobPost.getCreatedAt(),
                applicantCount,
                company.getId(),
                company.getCompanyName(),
                company.getLogoUrl(),
                company.getRating(),
                company.getReviewCount(),
                company.getCompanyOverview(),
                company.getLocation()
        );
    }

    public JobPost toEntity(JobPostCreationDto dto) {
        JobPost jobPost = new JobPost();
        jobPost.setTitle(dto.title());
        jobPost.setDescription(dto.description());
        jobPost.setRequiredSkills(dto.requiredSkills());
        jobPost.setEmploymentType(dto.employmentType());
        jobPost.setEducation(dto.education());
        jobPost.setSalary(dto.salary());
        jobPost.setLocation(dto.location());
        jobPost.setExperience(dto.experience());
        jobPost.setOpening(dto.openings());
        jobPost.setRolesAndResponsibilities(dto.rolesAndResponsibilities());
        jobPost.setMustHave(dto.mustHave());
        jobPost.setRole(dto.role());
        jobPost.setIndustryType(dto.industryType());
        jobPost.setDepartment(dto.department());
        jobPost.setRoleCategory(dto.roleCategory());
        return jobPost;
    }

    public JobApplicationResponseDto toDto(JobApplication jobApplication) {
        return new JobApplicationResponseDto(
                jobApplication.getId(),
                jobApplication.getJobPost().getId(),
                jobApplication.getJobPost().getTitle(),
                jobApplication.getJobPost().getCompany().getCompanyName(),
                jobApplication.getStatus(),
                jobApplication.getAppliedAt()
        );
    }

    public EmployerApplicationResponseDto toAppDto(JobApplication jobApplication) {
        return new EmployerApplicationResponseDto(
                jobApplication.getId(),
                jobApplication.getJobPost().getId(),
                jobApplication.getJobPost().getTitle(),
                jobApplication.getSeeker().getId(),
                jobApplication.getSeeker().getFullName(),
                jobApplication.getSeeker().getEmail(),
                jobApplication.getSeeker().getMobileNumber(),
                jobApplication.getStatus(),
                jobApplication.getAppliedAt()
        );
    }
}
