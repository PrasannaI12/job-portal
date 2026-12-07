package com.example.jobportal.repository;

import com.example.jobportal.entity.JobPost;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface JobPostRepository extends JpaRepository<JobPost, Long> {

    List<JobPost> findAllByCompanyId(Long companyId);

    @Query(value = """
            SELECT j.* FROM job_posts j
            JOIN companies c ON j.company_id = c.id
            WHERE (:companyId IS NULL OR j.company_id = :companyId)
              AND (
                  :keyword IS NULL
                  OR LOWER(j.title) LIKE LOWER(CONCAT('%', :keyword, '%'))
                  OR LOWER(j.description) LIKE LOWER(CONCAT('%', :keyword, '%'))
                  OR LOWER(c.company_name) LIKE LOWER(CONCAT('%', :keyword, '%'))
                  OR LOWER(CAST(j.required_skills AS text)) LIKE LOWER(CONCAT('%', :keyword, '%'))
              )
            """, nativeQuery = true)
    List<JobPost> searchJobs(@Param("keyword") String keyword, @Param("companyId") Long companyId);

    @Query(value = """
            SELECT DISTINCT suggestion FROM (
                SELECT j.title AS suggestion
                FROM job_posts j
                WHERE LOWER(j.title) LIKE LOWER(CONCAT('%', :query, '%'))
                UNION
                SELECT c.company_name AS suggestion
                FROM companies c
                WHERE LOWER(c.company_name) LIKE LOWER(CONCAT('%', :query, '%'))
                UNION
                SELECT unnest(j.required_skills) AS suggestion
                FROM job_posts j
            ) AS all_suggestions
            WHERE LOWER(suggestion) LIKE LOWER(CONCAT('%', :query, '%'))
            """, nativeQuery = true)
    List<String> findSearchSuggestions(@Param("query") String query);
}