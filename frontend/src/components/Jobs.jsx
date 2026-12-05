import { useEffect, useState } from "react";
import ConnectWith from "./ConnectWith";
import JobCard from "./JobCard";
import styles from "./Jobs.module.css";
import api from "../api/axios";
import axios from "axios";

const Jobs = ({ company }) => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const companyId = company?.id;

  useEffect(() => {
    if (!companyId) return;
    const controller = new AbortController();
    const fetchCompanyJobs = async () => {
      try {
        setLoading(true);
        const response = await api.get("/jobs", {
          params: { companyId },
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
    fetchCompanyJobs();
    return () => controller.abort();
  }, [companyId]);

  if (loading) return <p className="text-center my-4">Loading jobs...</p>;
  if (error)
    return <p className="text-danger text-center my-4">Error: {error}</p>;
  if (jobs.length === 0)
    return (
      <p className="text-center my-4">No open positions at this company</p>
    );

  return (
    <>
      <h2 className={styles.headJobs}>
        {jobs.length} Job openings at {company.companyName}
      </h2>
      <div className={styles.tabContent}>
        <div className={styles.leftContainer}>
          <ul style={{ listStyle: "none" }}>
            {jobs.map((job) => (
              <li key={job.id} className={styles.listItem}>
                <JobCard job={job} />
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.rightContainer}>
          <ConnectWith company={company} />
        </div>
      </div>
    </>
  );
};

export default Jobs;
