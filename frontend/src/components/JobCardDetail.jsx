import { IoBriefcaseOutline } from "react-icons/io5";
import styles from "./JobCardDetail.module.css";
import { LuDollarSign } from "react-icons/lu";
import { MdOutlinePushPin } from "react-icons/md";
import { GrLocation } from "react-icons/gr";
import { timeAgo } from "./JobCard";
import { Link, useParams } from "react-router-dom";

const JobCardDetail = ({ job }) => {
  const { id } = useParams();

  const formatReview = () => {
    let num = job.companyReviewCount;
    if (num < 1000) {
      return num;
    }
    return Math.round(num / 100 / 10) + "K";
  };

  return (
    <div className={styles.jobHeaderContainer}>
      <div className={styles.headerContainer}>
        <div className={styles.topHead}>
          <header>
            <h1 className={styles.headerTitle} title="Financial Controller">
              {job.title}
            </h1>
          </header>
          <div className={styles.headerCompName}>
            <a href="#">{job.companyName}</a>
          </div>
          <div className={styles.ratingWrapper}>
            <span className={styles.rating}>⭐ {job.companyRating}</span>
            <span className={styles.reviews}>{formatReview()} Reviews</span>
          </div>
        </div>
        <Link to={`/companies/${id}`} className={styles.compBannerLink}>
          <img
            src={job.companyLogoUrl}
            alt={`${job.companyName} logo`}
            className={styles.compBanner}
          />
        </Link>
      </div>
      <div className={styles.stylesLeft}>
        <div className={styles.expSalaryContainer}>
          <div className={styles.expDiv}>
            <IoBriefcaseOutline className={styles.iconBag} />
            <span>{job.experience} years</span>
          </div>
          <span className={styles.greySeparator}></span>
          <div className={styles.salary}>
            <LuDollarSign className={styles.salaryIcon} />
            <span>{job.salary}</span>
          </div>
        </div>
        <div className={styles.wfhmode}>
          <MdOutlinePushPin className={styles.wfhPinIcon} />
          <span>Hybrid</span>
        </div>
        <div className={styles.loc}>
          <GrLocation className={styles.locationIcon} />
          <span className={styles.location}>{job.location}</span>
        </div>
      </div>
      <div className={styles.bottomPart}>
        <div className={styles.jdStats}>
          <span className={styles.stat}>
            <label>Posted: </label>
            <span>{` ${timeAgo(job.createdAt)}`}</span>
          </span>
          <span className={styles.stat}>
            <label>Openings: </label>
            <span>{` ${job.openings}`}</span>
          </span>
          <span className={styles.stat}>
            <label>Applicants: </label>
            <span>{` ${job.applicantCount}`}</span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default JobCardDetail;
