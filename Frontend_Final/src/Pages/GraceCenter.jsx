import React from 'react';
import './GraceCenter.css';
import { useNavigate } from 'react-router-dom';

const GraceCenter = () => {
  const navigate = useNavigate();

  const handleGoBack = () => {
    navigate(-1);
  };

  return (
    <div className="grace-center-container">
      <div className="grace-center-header">
        <button onClick={handleGoBack} className="back-button">
          ← Back
        </button>
        <h1>Grace Center & Madego Management System</h1>
      </div>
      
      <div className="grace-center-content">
        <div className="about-section">
          <h2>About Grace Center</h2>
          <p>
            Grace Center is dedicated to providing loving homes and comprehensive care for children in need. 
            We believe every child deserves a safe, nurturing environment where they can thrive and reach their full potential.
          </p>
        </div>

        <div className="about-section">
          <h2>About Madego Management System</h2>
          <p>
            The Madego Management System is a comprehensive digital platform designed to streamline and optimize 
            the operations of Grace Center. This innovative system manages every aspect of the adoption process, 
            from initial case assessment to final placement, ensuring efficiency, transparency, and the best possible outcomes for children.
          </p>
        </div>

        <div className="about-section">
          <h2>System Features</h2>
          <div className="features-grid">
            <div className="feature-item">
              <h3>👥 User Management</h3>
              <p>Multi-role system for Social Workers, Orphanage Managers, and System Administrators</p>
            </div>
            <div className="feature-item">
              <h3>📋 Case Management</h3>
              <p>Complete tracking of adoption cases from intake to completion</p>
            </div>
            <div className="feature-item">
              <h3>👶 Child Profiles</h3>
              <p>Detailed digital records for each child including medical, educational, and developmental information</p>
            </div>
            <div className="feature-item">
              <h3>👨‍👩‍👧‍👦 Parent Profiles</h3>
              <p>Comprehensive assessment and documentation of prospective adoptive parents</p>
            </div>
            <div className="feature-item">
              <h3>📊 Analytics & Reporting</h3>
              <p>Real-time dashboards and reports for monitoring system performance and outcomes</p>
            </div>
            <div className="feature-item">
              <h3>📅 Appointment Scheduling</h3>
              <p>Automated scheduling system for visits, assessments, and meetings</p>
            </div>
          </div>
        </div>

        <div className="about-section">
          <h2>Our Mission</h2>
          <p>
            Through the combination of Grace Center's compassionate care and the Madego Management System's 
            technological efficiency, we strive to create loving families while ensuring the highest standards 
            of child welfare and protection. Our integrated approach allows us to focus more on what matters most - 
            the children - while maintaining excellent organizational standards.
          </p>
        </div>

        <div className="about-section">
          <h2>Who We Are</h2>
          <p>
            The Grace Center Foundation was founded in Tahsas 1998 to Tahsas 1999 E.C. Marcie Erickson is the founder and Executive Director of the Grace Center Foundation, which is a non-profit organization dedicated to transforming the lives of orphaned and abandoned children.
          </p>
          <p>
            Established with a vision to create loving families, Grace Center has been a beacon of hope for children in need. Our team of dedicated social workers, caregivers, and volunteers work tirelessly to ensure each child receives the love, education, and healthcare they deserve. The Madego Management System empowers our staff to work more efficiently, allowing them to spend more quality time with the children.
          </p>
        </div>

        <div className="about-section">
          <h2>Our Services</h2>
          <ul>
            <li>Child adoption and placement services</li>
            <li>Comprehensive child care and development programs</li>
            <li>Family counseling and support</li>
            <li>Educational support and tutoring</li>
            <li>Healthcare and medical services</li>
            <li>Psychological and emotional support</li>
            <li>Digital case management and tracking</li>
            <li>Automated reporting and compliance monitoring</li>
          </ul>
        </div>

        <div className="about-section">
          <h2>Our Values</h2>
          <div className="values-grid">
            <div className="value-item">
              <h3>Love & Compassion</h3>
              <p>We approach every child with unconditional love and compassion.</p>
            </div>
            <div className="value-item">
              <h3>Integrity</h3>
              <p>We operate with transparency and honesty in all our dealings.</p>
            </div>
            <div className="value-item">
              <h3>Excellence</h3>
              <p>We strive for the highest standards in child care and service delivery.</p>
            </div>
            <div className="value-item">
              <h3>Innovation</h3>
              <p>We embrace technology to improve our processes and outcomes.</p>
            </div>
            <div className="value-item">
              <h3>Community</h3>
              <p>We build strong relationships with families and communities.</p>
            </div>
            <div className="value-item">
              <h3>Efficiency</h3>
              <p>We optimize our operations to serve more children effectively.</p>
            </div>
          </div>
        </div>

        <div className="about-section">
          <h2>System Benefits</h2>
          <div className="benefits-list">
            <div className="benefit-item">
              <h3>🚀 Increased Efficiency</h3>
              <p>Streamlined processes reduce administrative burden by 60%</p>
            </div>
            <div className="benefit-item">
              <h3>🔒 Enhanced Security</h3>
              <p>Role-based access ensures sensitive data remains protected</p>
            </div>
            <div className="benefit-item">
              <h3>📈 Better Outcomes</h3>
              <p>Data-driven insights help improve placement success rates</p>
            </div>
            <div className="benefit-item">
              <h3>🌐 Accessibility</h3>
              <p>Cloud-based system allows secure access from anywhere</p>
            </div>
          </div>
        </div>

        </div>
      
      <footer className="grace-center-footer">
      
        
        <div className="footer-bottom">
          <p>&copy; 2026 Grace Center & Madego Management System. All rights reserved.</p>
          <p>Made with ❤️ for children in need</p>
        </div>
      </footer>
    </div>
  );
};

export default GraceCenter;
