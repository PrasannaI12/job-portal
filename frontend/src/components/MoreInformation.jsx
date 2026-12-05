import styles from "./MoreInformation.module.css";

const MoreInformation = ({ company }) => {
  return (
    <div className={styles.moreInfo}>
      <h4 className={styles.moreInfoTitle}>More Information</h4>
      <table className={styles.items}>
        <tr className={styles.infoItem}>
          <td className={`${styles.keyLabel} ${styles.typ14Bold}`}>Type</td>
          <td className={`${styles.colon} ${styles.typ14Bold}`}>:</td>
          <td className={`${styles.val} ${styles.typ14Medium}`}>Public</td>
        </tr>
        <tr className={styles.infoItem}>
          <td className={`${styles.keyLabel} ${styles.typ14Bold}`}>Founded</td>
          <td className={`${styles.colon} ${styles.typ14Bold}`}>:</td>
          <td className={`${styles.val} ${styles.typ14Medium}`}>
            {company.founded}
          </td>
        </tr>
        <tr className={styles.infoItem}>
          <td className={`${styles.keyLabel} ${styles.typ14Bold}`}>
            Company Size
          </td>
          <td className={`${styles.colon} ${styles.typ14Bold}`}>:</td>
          <td className={`${styles.val} ${styles.typ14Medium}`}>
            {company.employees}+
          </td>
        </tr>
        <tr className={styles.infoItem}>
          <td className={`${styles.keyLabel} ${styles.typ14Bold}`}>
            Headquarters
          </td>
          <td className={`${styles.colon} ${styles.typ14Bold}`}>:</td>
          <td className={`${styles.val} ${styles.typ14Medium}`}>
            {company.headquarters}
          </td>
        </tr>
        <tr className={styles.infoItem}>
          <td className={`${styles.keyLabel} ${styles.typ14Bold}`}>Website</td>
          <td className={`${styles.colon} ${styles.typ14Bold}`}>:</td>
          <td className={`${styles.val} ${styles.typ14Medium}`}>
            <a href={company.website} target="_blank">
              {company.website}
            </a>
          </td>
        </tr>
      </table>
    </div>
  );
};

export default MoreInformation;
