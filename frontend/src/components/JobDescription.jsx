import styles from "./JobDescription.module.css";
import { FaSquareFacebook } from "react-icons/fa6";
import { FaSquareXTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";

const JobDescription = ({ job }) => {
  const formatKeySkills = () => {
    const skills = job.requiredSkills;
    let keySkills = "";
    for (const skill of skills) {
      if (skill === skills.at(-1)) {
        keySkills += skill;
      } else {
        keySkills += `${skill} | `;
      }
    }
    return keySkills;
  };

  const roles = job?.rolesAndResponsibilities;
  const mustHaves = job.mustHave;

  const formatEmpType = () => {
    let empType = job.employmentType;
    let str = empType.toLowerCase();
    return ` ${empType.charAt(0)}${str.slice(1)}`;
  };

  return (
    <section className={styles.jobDescContainer}>
      <div>
        <h2>Job Description</h2>
      </div>
      <div className={styles.mainDetails}>
        <br />
        <p>{job.description}</p>
        <br />
        <p>
          <strong>Key Skills: </strong>
          {formatKeySkills()}
        </p>
        <p>
          <br />
          <strong>Roles & Responsibilities</strong>
        </p>
        <ul>
          {roles.map((role) => (
            <li key={role}>{role}</li>
          ))}
        </ul>
        <br />
        <p>
          <strong>Must Have: </strong>
          <br />
          {mustHaves.map((mustHave) => (
            <span key={mustHave} style={{ display: "block" }}>
              {mustHave}
            </span>
          ))}
        </p>
      </div>
      <div className={styles.otherDetails}>
        <div className={styles.details}>
          <label>Role:</label>
          <span> {job.role}</span>
        </div>
        <div className={styles.details}>
          <label>Industry Type:</label>
          <span> {job.industryType}</span>
        </div>
        <div className={styles.details}>
          <label>Department:</label>
          <span> {job.department}</span>
        </div>
        <div className={styles.details}>
          <label>Employment Type: </label>
          <span>{formatEmpType()}</span>
        </div>
        <div className={styles.details}>
          <label>Role Category: </label>
          <span> {job.roleCategory}</span>
        </div>
      </div>
      <div className={styles.educationDetails}>
        <div className={styles.heading}>Education</div>
        <div className={styles.details}>
          <label>UG: </label>
          <span> {job.education}</span>
        </div>
        <div className={styles.details}>
          <label>PG: </label>
          <span> MCA in Any Specialization, M.Tech in Any Specialization</span>
        </div>
      </div>
      <div className={styles.descFooter}>
        <a href="#">
          <FaSquareFacebook style={{ color: "#1877f2" }} />
        </a>
        <a href="#">
          <FaSquareXTwitter style={{ color: "#000" }} />
        </a>
        <a href="#">
          <FaLinkedin style={{ color: "#037bb5" }} />
        </a>
      </div>
    </section>
  );
};

export default JobDescription;
