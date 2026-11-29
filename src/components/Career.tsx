import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&amp;</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Developer &amp; AI Systems Architect</h4>
                <h5>Independent Engineering Studio · Remote</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              2023 – Present: Architected and launched 15+ production platforms
              spanning AI WhatsApp SaaS (Abhi-X), luxury retail e-commerce
              (Saree Studio by Jaya), live cohort EdTech (Qelvanto Academy &amp;
              X Campus), and real-time voice &amp; Android AI agents (Kanu AI,
              Apna AI, Kaniska AI).
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Web &amp; Automation Engineer</h4>
                <h5>Product &amp; Freelance Client Engagements</h5>
              </div>
              <h3>2022</h3>
            </div>
            <p>
              2022 – 2023: Delivered custom portals, Stripe &amp; Cashfree v3
              payment gateways, and Supabase/Firestore role-based backends for
              healthcare, OTT streaming, and institutional clients with automated
              B2B lead pipelines and Schema.org SEO.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Bachelor of Computer Applications (BCA)</h4>
                <h5>Google Cloud, React/Next.js &amp; OWASP Certified</h5>
              </div>
              <h3>EDU</h3>
            </div>
            <p>
              Focused on Software Engineering, Data Structures, Web Architecture
              &amp; DBMS. Certified in Google Cloud &amp; Gemini AI Systems
              Architecture, Production React/Next.js/Node.js Engineering, and
              Core Web Vitals &amp; OWASP Security.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
