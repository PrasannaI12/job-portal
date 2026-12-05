import styles from "./KeyHighlights.module.css";
import img1 from "../../public/images/img_Job_Security.png";
import img2 from "../../public/images/img_Company_Culture.png";
import img3 from "../../public/images/img_Work_Life.png";

const KeyHighlights = ({ company }) => {
  return (
    <div className={styles.keyHighlights}>
      <div className={styles.keyHighlightsTitle}>
        Key highlights at {company.companyName}
      </div>
      <div className={styles.keyHighlightsBody}>
        <div className={styles.commonCard}>
          <div className={styles.commonCardIcon}>
            <img src={img1} alt="Job Security Image" />
          </div>
          <div className={styles.commonCardDesc}>
            <div className={styles.name}>Job Security</div>
            <div className={styles.label}>Highly rated</div>
          </div>
        </div>
        <div className={styles.commonCard}>
          <div className={styles.commonCardIcon}>
            <img src={img2} alt="Job Security Image" />
          </div>
          <div className={styles.commonCardDesc}>
            <div className={styles.name}>Company Culture</div>
            <div className={styles.label}>Highly rated</div>
          </div>
        </div>
        <div className={styles.commonCard}>
          <div className={styles.commonCardIcon}>
            <img src={img3} alt="Job Security Image" />
          </div>
          <div className={styles.commonCardDesc}>
            <div className={styles.name}>Work Life</div>
            <div className={styles.label}>Highly rated</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KeyHighlights;
