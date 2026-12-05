import { useLocation, useParams } from "react-router-dom";
import AboutCompany from "../../components/AboutCompany";
import JobCardDetail from "../../components/JobCardDetail";
import JobDescription from "../../components/JobDescription";
import styles from "./JobDetailPage.module.css";
import { useEffect, useState } from "react";
import api from "../../api/axios";
import axios from "axios";

const JobDetailPage = () => {
  const { id } = useParams();
  const location = useLocation();
  console.log(location);
  const passedJob = location.state?.job;

  const [job, setJob] = useState(passedJob || null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (passedJob && String(passedJob.id) === id) return;

    const controller = new AbortController();
    const fetchJobDetail = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/jobs/${id}`, {
          signal: controller.signal,
        });
        setJob(response.data);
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
    fetchJobDetail();

    return () => controller.abort();
  }, [id, passedJob]);

  if (loading)
    return <p className="text-center my-5">Loading job details...</p>;
  if (error)
    return <p className="text-danger text-center my-5">Error: {error}</p>;
  if (!job) return null;

  return (
    <div className={styles.bannerBg}>
      <div className={styles.jobContainer}>
        <JobCardDetail job={job} />
        <JobDescription job={job} />
        <AboutCompany job={job} />
      </div>
    </div>
  );
};

export default JobDetailPage;
