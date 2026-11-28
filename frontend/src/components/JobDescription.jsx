import styles from "./JobDescription.module.css";
import { FaSquareFacebook } from "react-icons/fa6";
import { FaSquareXTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";

const JobDescription = () => {
  return (
    <section className={styles.jobDescContainer}>
      <div>
        <h2>Job Description</h2>
      </div>
      <div className={styles.mainDetails}>
        <br />
        <p>
          We are hiring C++ Developers with 1-3 years of hands-on software
          development experience for Bangalore. <br />
          Candidates should have strong development experience in C++, C and
          UNIX/Linux environments, with hands-on programming, debugging and
          application development experience.
        </p>
        <br />
        <p>
          <strong>Key Skills: </strong>C++ | C | UNIX | Linux | OOP | Data
          Structures | Multithreading | STL | Debugging | Software Development
        </p>
        <p>
          <br />
          <strong>Roles & Responsibilities</strong>
        </p>
        <ul>
          <li>Develop and maintain applications using C/C++</li>
          <li>Work in UNIX/Linux environments</li>
          <li>Write efficient, maintainable and reusable C++ code</li>
          <li>Work with OOP, Data Structures and STL</li>
          <li>Debug and troubleshoot application issues</li>
          <li>Participate in development, testing and defect fixing</li>
          <li>
            Collaborate with technical teams throughout the development
            lifecycle
          </li>
        </ul>
        <br />
        <p>
          <strong>Must Have: </strong>
          <br />
          1-2 years of relevant Java development experience <br />
          Strong hands-on experience in Java + Spring Boot
        </p>
      </div>
      <div className={styles.otherDetails}>
        <div className={styles.details}>
          <label>Role:</label>
          <span> Back End Developer</span>
        </div>
        <div className={styles.details}>
          <label>Industry Type:</label>
          <span> IT Services & Consulting</span>
        </div>
        <div className={styles.details}>
          <label>Department:</label>
          <span> Engineering - Software & QA</span>
        </div>
        <div className={styles.details}>
          <label>Employment Type: </label>
          <span> Full Time, Permanent</span>
        </div>
        <div className={styles.details}>
          <label>Role Category: </label>
          <span> Software Development</span>
        </div>
      </div>
      <div className={styles.educationDetails}>
        <div className={styles.heading}>Education</div>
        <div className={styles.details}>
          <label>UG: </label>
          <span>
            {" "}
            B.Tech / B.E. in Any Specialization, B.C.A. in Any Specialization
          </span>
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
