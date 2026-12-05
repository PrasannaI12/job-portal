import styles from "./AboutUs.module.css";

const AboutUs = ({ company }) => {
  return (
    <div className={styles.aboutUs}>
      <h2 className={styles.aboutUsTitle}>About us</h2>
      <div className={styles.contentContainer}>
        <div className={styles.videoContainer}>
          <iframe
            width="560"
            height="315"
            src={`https://www.youtube.com/embed/${company.videoId}`}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        </div>
        <span className={styles.description}>{company.companyOverview}</span>
      </div>
    </div>
  );
};

export default AboutUs;
