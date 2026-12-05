import styles from "./AboutCompany.module.css";

const AboutCompany = ({ job }) => {
  return (
    <section className={styles.aboutCompany}>
      <header>
        <h2>About company</h2>
      </header>
      <div className={styles.compDetail}>{job.companyInfo}</div>
      <div className={styles.compInfo}>Company Info</div>
      <div className={styles.compInfoDetail}>
        <label>Address:</label>
        <span>{job.companyAddress}</span>
      </div>
    </section>
  );
};

export default AboutCompany;
