import styles from "./AboutCompany.module.css";

const AboutCompany = () => {
  return (
    <section className={styles.aboutCompany}>
      <header>
        <h2>About company</h2>
      </header>
      <div className={styles.compDetail}>
        Capgemini is a global business and technology transformation partner,
        helping organizations to accelerate their dual transition to a digital
        and sustainable world, while creating tangible impact for enterprises
        and society. It is a responsible and diverse group of 340,000 team
        members in more than 50 countries. With its strong over 55-year
        heritage, Capgemini is trusted by its clients to unlock the value of
        technology to address the entire breadth of their business needs. It
        delivers end-to-end services and solutions leveraging strengths from
        strategy and design to engineering, all fueled by its market leading
        capabilities in AI, cloud and data, combined with its deep industry
        expertise and partner ecosystem. The Group reported 2023 global revenues
        of 22.5 billion (Euro). <br />
        <br />
        Capgemini in India comprises nearly 175,000 team members working across
        13 locations: Bangalore, Bhubaneswar, Chennai, Coimbatore, Gandhinagar,
        Gurugram, Hyderabad, Kolkata, Mumbai, Noida, Pune, Salem and
        Tiruchirappalli. <br />
        <br />
        Get The Future You Want | Learn more about Capgemini in India at
        www.capgemini.com/in-en.
      </div>
      <div className={styles.compInfo}>Company Info</div>
      <div className={styles.compInfoDetail}>
        <label>Address:</label>
        <span>
          Godrej and Boyce Compound, Plant No. 05,LBS Marg, Vikhroli - West,
          Mumbai, NAVI MUMBAI, Maharashtra, India
        </span>
      </div>
    </section>
  );
};

export default AboutCompany;
