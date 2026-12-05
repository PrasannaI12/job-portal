import { useNavigate } from "react-router-dom";
import styles from "./CompanyCard.module.css";

const CompanyCard = ({ company, classes = {} }) => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/companies/${company.id}`, {
      state: { company, tab: "Overview" },
    });
  };

  const handleViewJobsClick = (e) => {
    e.stopPropagation();
    navigate(`/companies/${company.id}`, {
      state: { company, tab: "Jobs" },
    });
  };
  return (
    <section
      className={`card ${styles["my-card"]} ${classes.card || ""}`}
      onClick={handleCardClick}
    >
      <img
        src={company.logoUrl}
        className={`card-img-top ${styles["my-img"]} ${classes.img || ""}`}
        alt={`${company.title} logo`}
      />
      <div className={`card-body ${styles["my-body"]}`}>
        <h4 className={`card-title ${styles["my-title"]}`}>
          {company.companyName}
        </h4>
        <p className={`card-text ${styles["my-text"]} ${classes.text || ""}`}>
          {company.addDesc}
        </p>
        <button
          type="button"
          className={`btn-subtle theme-primary ${styles["jobs-btn"]}`}
          onClick={handleViewJobsClick}
        >
          View jobs
        </button>
      </div>
    </section>
  );
};

export default CompanyCard;
