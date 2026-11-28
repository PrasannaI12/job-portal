import { useEffect, useState } from "react";
import JobCard from "../../components/JobCard";
import styles from "./JobListPage.module.css";
import axios from "axios";
import api from "../../api/axios";

const JobListPage = () => {
  const dummyJobs = [
    {
      id: 1,
      title: "Financial Controller",
      location: "Pune, Mumbai (All Areas)",
      description:
        "Basic knowledge of Financial Processes & financial statements",
    },
    {
      id: 2,
      title: "Financial Controller",
      location: "Pune, Mumbai (All Areas)",
      description:
        "Basic knowledge of Financial Processes & financial statements",
    },
    {
      id: 3,
      title: "Financial Controller",
      location: "Pune, Mumbai (All Areas)",
      description:
        "Basic knowledge of Financial Processes & financial statements",
    },
  ];

  // const [jobs, setJobs] = useState([]);
  // const [loading, setLoading] = useState(true);
  // const [error, setError] = useState(null);

  // useEffect(() => {
  //   const controller = new AbortController();

  //   const fetchJobs = async () => {
  //     try {
  //       setLoading(true);
  //       const response = await api.get("/jobs", {
  //         signal: controller.signal,
  //       });
  //       setJobs(response.data);
  //     } catch (err) {
  //       if (!axios.isCancel(err)) {
  //         setError(err.response?.data?.message || err.message);
  //       }
  //     } finally {
  //       if (!controller.signal.aborted) {
  //         setLoading(false);
  //       }
  //     }
  //   };
  //   fetchJobs();

  //   return () => controller.abort();
  // }, []);

  // if (loading) return <p>Loading jobs...</p>;
  // if (error) return <p>Error: {error}</p>;

  return (
    <div className={styles.jobListingContainer}>
      <span className={styles.jobsNum}>Showing {dummyJobs.length} Jobs</span>
      <ul style={{ listStyle: "none" }}>
        {dummyJobs.map((job) => (
          <li className={styles.listItem}>
            <JobCard key={job.id} job={job} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default JobListPage;
