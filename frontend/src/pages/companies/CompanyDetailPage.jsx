import styles from "./CompanyDetailPage.module.css";
//import fujitsuLogo from "../../../public/images/fujitsu_logo.png";
import Overview from "../../components/Overview";
import Jobs from "../../components/Jobs";
import { useEffect, useState } from "react";
//import banner from "../../../public/images/Fujitsu_Banner.png";
import { useLocation, useParams } from "react-router-dom";
import api from "../../api/axios";
import axios from "axios";

const CompanyDetailPage = () => {
  const location = useLocation();
  const [tab, setTab] = useState(location.state?.tab || "Overview");

  const { id } = useParams();
  console.log(location.state);
  const passedComp = location.state?.company;

  const [company, setCompany] = useState(passedComp || null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (passedComp && String(passedComp.id === id)) return;

    const controller = new AbortController();
    const fetchCompanyDetail = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/companies/${id}`, {
          signal: controller.signal,
        });
        setCompany(response.data);
      } catch (err) {
        if (!axios.isCancel(err)) {
          setError(err.response?.data?.message || err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };
    fetchCompanyDetail();

    return () => controller.abort();
  }, [id, passedComp]);

  if (loading)
    return <p className="text-center my-5">Loading company details...</p>;
  if (error)
    return <p className="text-danger text-center my-5">Error: {error}</p>;
  if (!company) return null;

  const tags = company.tags;

  return (
    <>
      <div className={styles.companyPageHeader}>
        <div className={styles.banner}>
          <div className={styles.imageWrapper}>
            <img src={company.bannerUrl} alt="Capgemini banner" />
            <div className={styles.converGradient}></div>
          </div>
        </div>
      </div>
      <div className={styles.companyPageBodyHeader}>
        <div className={styles.companyPageBody}>
          <div className={styles.companyInfoContainer}>
            <div className={styles.companyPhoto}>
              <div className={styles.companyPhotoWrapper}>
                <img src={company.logoUrl} alt="media" />
              </div>
            </div>
            <div className={styles.companyInfo}>
              <div className={styles.headingLine}>
                <h1 className={styles.headCont} title={company.companyName}>
                  {company.companyName}
                </h1>
                <div className={styles.companyInfoRnr}>
                  <span>⭐ {company.rating}</span>
                  <div className={styles.verticalSeparator}></div>
                  <span className={styles.reviews}>
                    {company.reviewCount / 1000}K reviews
                  </span>
                </div>
              </div>
              <div className={styles.tagline}>{company.tagLine}</div>
              <div className={styles.companyInfoTags}>
                {tags.map((tag) => (
                  <div key={tag} className={styles.chips}>
                    {tag}
                  </div>
                ))}
              </div>
            </div>
            <div className={styles.followButtonContainer}>
              <div className={styles.followCont}>
                <span className={styles.followers}>
                  {company.followers} followers
                </span>
                <span className={styles.followButton}>
                  <i className={styles.plus}></i>Follow
                </span>
              </div>
            </div>
          </div>
          <div className={styles.tabsContainer}>
            <div className={styles.tabListWrapper}>
              <div className={styles.tabList}>
                <div
                  onClick={() => setTab("Overview")}
                  className={`${styles.tabListItem} ${tab === "Overview" && styles.tabListActive}`}
                >
                  Overview
                </div>
                <div
                  onClick={() => setTab("Jobs")}
                  className={`${styles.tabListItem} ${tab === "Jobs" && styles.tabListActive}`}
                >
                  Jobs
                </div>
              </div>
            </div>
            <hr className={styles.partition} />
            {tab === "Jobs" ? (
              <Jobs company={company} />
            ) : (
              <Overview company={company} />
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default CompanyDetailPage;
