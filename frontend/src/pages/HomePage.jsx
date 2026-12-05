import { IoSearchOutline } from "react-icons/io5";
import CompanyCard from "../components/CompanyCard";
import styles from "./HomePage.module.css";
import { Link } from "react-router-dom";

const HomePage = () => {
  const companies = [
    {
      logoUrl: "/images/Amazon_logo.png",
      companyName: "Amazon",
      addDesc: "World's largest internet company.",
    },
    {
      logoUrl: "/images/acn_logo.jpg",
      companyName: "Accenture",
      addDesc: "Global leader in technology services.",
    },
    {
      logoUrl: "/images/Google__G__logo.svg",
      companyName: "Google",
      addDesc: "Trusted global solutions company.",
    },
    {
      logoUrl: "/images/1280px-Infosys_logo.svg.webp",
      companyName: "Infosys",
      addDesc: "Global leader in next-gen digital services & consulting.",
    },
  ];

  return (
    <>
      <div className={styles.headerContainer}>
        <h1 className={styles.mainTitle}>Find your dream job now</h1>
        <p id={styles.line}>5 lakh+ jobs for you to explore</p>
      </div>
      <div className={styles.wrapper}>
        <div className={styles["search-bar"]}>
          <IoSearchOutline />
          <input
            type="text"
            placeholder="Enter skills / designations / companies"
            className={styles["input-box"]}
          />
          <button
            type="button"
            className={`btn-solid theme-primary ${styles["search-btn"]}`}
          >
            Search
          </button>
        </div>
      </div>
      <h2 className={styles.headline}>Top companies hiring now</h2>
      <div className={styles["card-container"]}>
        {companies.map((company) => (
          <CompanyCard
            key={company.companyName}
            company={company}
          ></CompanyCard>
        ))}
      </div>
      <div id={styles["btn-container"]}>
        <Link
          to="/companies"
          className={`btn-outline theme-primary ${styles["companies-btn"]}`}
        >
          View all companies
        </Link>
      </div>
    </>
  );
};

export default HomePage;
