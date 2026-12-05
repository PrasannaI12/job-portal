import styles from "./ConnectWith.module.css";
import icon1 from "../../public/images/youtube-ot.910df5a9.svg";
import icon2 from "../../public/images/new-twitter.2f77ed44.svg";
import icon3 from "../../public/images/facebook-ot.497647f7.svg";
import icon4 from "../../public/images/instagram_icon.png";

const ConnectWith = ({ company }) => {
  return (
    <div className={styles.socialMediaContainer}>
      <h3 className={styles.title}>Connect with {company.companyName}</h3>
      <div className={styles.iconWrapper}>
        <a href="#" className={styles.icon}>
          <img src={icon1} alt="social img" />
        </a>
        <a href="#" className={styles.icon}>
          <img src={icon2} alt="social img" />
        </a>
        <a href="#" className={styles.icon}>
          <img src={icon3} alt="social img" />
        </a>
        <a href="#" className={styles.icon}>
          <img src={icon4} alt="social img" />
        </a>
      </div>
    </div>
  );
};

export default ConnectWith;
