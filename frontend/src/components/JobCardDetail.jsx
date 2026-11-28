import { IoBriefcaseOutline } from "react-icons/io5";
import styles from "./JobCardDetail.module.css";
import { LuDollarSign } from "react-icons/lu";
import { MdOutlinePushPin } from "react-icons/md";
import { GrLocation } from "react-icons/gr";
import acnLogo from "../assets/acn_logo.jpg";

const JobCardDetail = () => {
  return (
    <div className={styles.jobHeaderContainer}>
      <div className={styles.headerContainer}>
        <div className={styles.topHead}>
          <header>
            <h1 className={styles.headerTitle} title="Financial Controller">
              Financial Controller
            </h1>
          </header>
          <div className={styles.headerCompName}>
            <a href="#">Capgemini</a>
          </div>
          <div className={styles.ratingWrapper}>
            <span className={styles.rating}>⭐ 3.6</span>
            <span className={styles.reviews}>61.2K Reviews</span>
          </div>
        </div>
        <a href="#" className={styles.compBannerLink}>
          <img
            src={acnLogo}
            alt="Capgemini logo"
            className={styles.compBanner}
          />
        </a>
      </div>
      <div className={styles.stylesLeft}>
        <div className={styles.expSalaryContainer}>
          <div className={styles.expDiv}>
            <IoBriefcaseOutline className={styles.iconBag} />
            <span>4 - 9 years</span>
          </div>
          <span className={styles.greySeparator}></span>
          <div className={styles.salary}>
            <LuDollarSign className={styles.salaryIcon} />
            <span>Not Disclosed</span>
          </div>
        </div>
        <div className={styles.wfhmode}>
          <MdOutlinePushPin className={styles.wfhPinIcon} />
          <span>Hybrid</span>
        </div>
        <div className={styles.loc}>
          <GrLocation className={styles.locationIcon} />
          <span className={styles.location}>Pune, Mumbai (All Areas)</span>
        </div>
      </div>
      <div className={styles.bottomPart}>
        <div className={styles.jdStats}>
          <span className={styles.stat}>
            <label>Posted: </label>
            <span> 6 days ago</span>
          </span>
          <span className={styles.stat}>
            <label>Openings: </label>
            <span> 1</span>
          </span>
          <span className={styles.stat}>
            <label>Applicants: </label>
            <span> 100+</span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default JobCardDetail;
