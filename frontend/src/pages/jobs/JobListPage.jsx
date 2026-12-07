import { useEffect, useState } from "react";
import JobCard from "../../components/JobCard";
import styles from "./JobListPage.module.css";
import axios from "axios";
import api from "../../api/axios";
import { useSearchParams } from "react-router-dom";

const JobListPage = () => {
  const [searchParams] = useSearchParams();
  const keyword = searchParams.get("keyword" || "");

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchJobs = async () => {
      try {
        setLoading(true);
        const response = await api.get("/jobs", {
          params: { keyword },
          signal: controller.signal,
        });
        setJobs(response.data);
      } catch (err) {
        if (!axios.isCancel(err)) {
          setError(err.response?.data?.message || err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };
    fetchJobs();

    return () => controller.abort();
  }, []);

  if (loading) return <p className="text-center my-5">Loading jobs...</p>;
  if (error)
    return <p className="text-danger text-center my-5">Error: {error}</p>;

  return (
    <div className={styles.jobListingContainer}>
      <span className={styles.jobsNum}>Showing {jobs.length} Jobs</span>
      <ul style={{ listStyle: "none" }}>
        {jobs.map((job) => (
          <li key={job.id} className={styles.listItem}>
            <JobCard job={job} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default JobListPage;
