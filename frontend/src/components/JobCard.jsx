import styles from "./JobCard.module.css";
import { MdOutlineWorkOutline } from "react-icons/md";
import { GrLocation } from "react-icons/gr";
import { CgNotes } from "react-icons/cg";
import { FaRegBookmark } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export function timeAgo(timestamp) {
  if (!timestamp) return "";

  const past = new Date(timestamp);
  const now = new Date();
  const diffInSeconds = Math.floor((now - past) / 1000);

  if (diffInSeconds < 60) {
    return "Just now";
  }
  const intervals = [
    { label: "year", seconds: 31536000 },
    { label: "month", seconds: 2592000 },
    { label: "week", seconds: 604800 },
    { label: "day", seconds: 86400 },
    { label: "hour", seconds: 3600 },
    { label: "minute", seconds: 60 },
  ];

  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "always" });
  for (const interval of intervals) {
    const count = Math.floor(diffInSeconds / interval.seconds);
    if (count >= 1) {
      return rtf.format(-count, interval.label);
    }
  }
  return "Just now";
}

const JobCard = ({ job }) => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/jobs/${job.id}`, { state: { job } });
  };

  function trimExp() {
    let expStr = job.experience;
    if (expStr === null) {
      expStr = "0";
    }
    return expStr.replaceAll(" ", "");
  }

  const formatReview = () => {
    let num = job.companyReviewCount;
    if (num < 1000) {
      return num;
    }
    return Math.round(num / 100 / 10) + "K";
  };

  const exp = trimExp();
  const skills = job.requiredSkills;

  return (
    <div className={styles.layoutWrapper} onClick={handleCardClick}>
      <div className={styles.row1}>
        <h2>
          <a href="#" className={styles.title}>
            {job.title}
          </a>
        </h2>
        <span className={styles.imagewrap}>
          <img
            src={job.companyLogoUrl}
            alt="Google logo"
            className={styles.logoImage}
          />
        </span>
      </div>
      <div className={styles.row2}>
        <a href="#" className={styles.compName}>
          {job.companyName}
        </a>
        <div className={styles.ratingWrapper}>
          <span className={styles.rating}>⭐ {job.companyRating}</span>
          <span className={styles.reviews}>{formatReview()} Reviews</span>
        </div>
      </div>
      <div className={styles.row3}>
        <span className={styles.expWrap}>
          <span className={styles.expIcon}>
            <MdOutlineWorkOutline />
          </span>
          <span title="4-9 Yrs" className={styles.expwdth}>
            {exp} Yrs
          </span>
        </span>
        <span className={styles.locWrap}>
          <span className={styles.locIcon}>
            <GrLocation />
          </span>
          <span
            title="Hybrid - Pune, Mumbai (All Areas)"
            className={styles.locWdth}
          >
            {job.location}
          </span>
        </span>
      </div>
      <div className={styles.row4}>
        <span className={styles.jobDesc}>
          <span className={styles.descIcon}>
            <CgNotes />
          </span>
          {job.description}
        </span>
      </div>
      <div className={styles.row5}>
        <ul className={styles.tags}>
          {skills.map((skill) => (
            <li key={skill} className={styles.tagLi}>
              {skill}
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.row6}>
        <span className={styles.jobPostDay}>{timeAgo(job.createdAt)}</span>
        <span className={styles.saveJobTag} role="button">
          <FaRegBookmark className={styles.saveIcon} />
          Save
        </span>
      </div>
    </div>
  );
};

export default JobCard;
