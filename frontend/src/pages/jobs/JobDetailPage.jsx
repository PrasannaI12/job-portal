import AboutCompany from "../../components/AboutCompany";
import JobCardDetail from "../../components/JobCardDetail";
import JobDescription from "../../components/JobDescription";
import styles from "./JobDetailPage.module.css";

const JobDetailPage = () => {
  return (
    <div className={styles.bannerBg}>
      <div className={styles.jobContainer}>
        <JobCardDetail />
        <JobDescription />
        <AboutCompany />
      </div>
    </div>
  );
};

export default JobDetailPage;
