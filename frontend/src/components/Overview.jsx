import AboutUs from "./AboutUs";
import ConnectWith from "./ConnectWith";
import KeyHighlights from "./KeyHighlights";
import MoreInformation from "./MoreInformation";
import styles from "./Overview.module.css";

const Overview = ({ company }) => {
  return (
    <div className={styles.tabContent}>
      <div className={styles.leftContainer}>
        <AboutUs company={company} />
        <MoreInformation company={company} />
      </div>
      <div className={styles.rightContainer}>
        <KeyHighlights company={company} />
        <ConnectWith company={company} />
      </div>
    </div>
  );
};

export default Overview;
