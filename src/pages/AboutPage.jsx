const AboutPage = () => {
  return (
    <div className="about-page">
      <div className="container py-5">
        {/* Header Section */}
        <div className="row mb-5">
          <div className="col-lg-8 mx-auto text-center">
            <h1 className="page-title">About TaskFlow</h1>
            <p className="lead text-muted">
              We're passionate about helping you stay organized and productive. 
              TaskFlow was built with modern web technologies to provide a seamless task management experience.
            </p>
          </div>
        </div>

        {/* Mission Section */}
        <div className="row mb-5">
          <div className="col-lg-6">
            <div className="about-card">
              <h3 className="mb-4">
                <i className="bi bi-target me-2 text-primary"></i>
                Our Mission
              </h3>
              <p>
                To simplify task management and boost productivity through an intuitive, 
                modern, and feature-rich platform that adapts to your workflow.
              </p>
              <p>
                We believe that staying organized shouldn't be complicated. TaskFlow 
                combines powerful features with a beautiful, easy-to-use interface.
              </p>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="about-card">
              <h3 className="mb-4">
                <i className="bi bi-eye me-2 text-primary"></i>
                Our Vision
              </h3>
              <p>
                To become the go-to task management solution for individuals and teams 
                who value both functionality and design excellence.
              </p>
              <p>
                We envision a world where managing tasks is not just efficient, 
                but also enjoyable and inspiring.
              </p>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="row mb-5">
          <div className="col-12">
            <h2 className="text-center mb-5">Key Features</h2>
          </div>
          <div className="col-md-3 mb-4">
            <div className="feature-item">
              <div className="feature-icon-small">
                <i className="bi bi-plus-circle"></i>
              </div>
              <h5>Easy Task Creation</h5>
              <p>Add tasks quickly with our intuitive form</p>
            </div>
          </div>
          <div className="col-md-3 mb-4">
            <div className="feature-item">
              <div className="feature-icon-small">
                <i className="bi bi-flag"></i>
              </div>
              <h5>Priority Management</h5>
              <p>Set priorities to focus on what matters</p>
            </div>
          </div>
          <div className="col-md-3 mb-4">
            <div className="feature-item">
              <div className="feature-icon-small">
                <i className="bi bi-check-circle"></i>
              </div>
              <h5>Progress Tracking</h5>
              <p>Monitor your completion rate and productivity</p>
            </div>
          </div>
          <div className="col-md-3 mb-4">
            <div className="feature-item">
              <div className="feature-icon-small">
                <i className="bi bi-graph-up"></i>
              </div>
              <h5>Analytics Dashboard</h5>
              <p>Get insights into your task patterns</p>
            </div>
          </div>
        </div>

        {/* Technology Section */}
        <div className="row mb-5">
          <div className="col-12">
            <div className="tech-card">
              <h3 className="text-center mb-4">
                <i className="bi bi-code-slash me-2 text-primary"></i>
                Built with Modern Technology
              </h3>
              <div className="row">
                <div className="col-md-2 col-4 mb-3">
                  <div className="tech-item">
                    <div className="tech-logo react-logo">
                      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="12" cy="12" r="2" fill="#61DAFB"/>
                        <path d="M12 1C13.1 1 14 1.9 14 3C14 4.1 13.1 5 12 5C10.9 5 10 4.1 10 3C10 1.9 10.9 1 12 1ZM21 12C21 13.1 20.1 14 19 14C17.9 14 17 13.1 17 12C17 10.9 17.9 10 19 10C20.1 10 21 10.9 21 12ZM3 12C3 10.9 3.9 10 5 10C6.1 10 7 10.9 7 12C7 13.1 6.1 14 5 14C3.9 14 3 13.1 3 12ZM12 19C10.9 19 10 19.9 10 21C10 22.1 10.9 23 12 23C13.1 23 14 22.1 14 21C14 19.9 13.1 19 12 19Z" fill="#61DAFB"/>
                        <path d="M12 5C15.87 5 19 8.13 19 12C19 15.87 15.87 19 12 19C8.13 19 5 15.87 5 12C5 8.13 8.13 5 12 5Z" stroke="#61DAFB" strokeWidth="2" fill="none"/>
                      </svg>
                    </div>
                    <span>React</span>
                  </div>
                </div>
                <div className="col-md-2 col-4 mb-3">
                  <div className="tech-item">
                    <div className="tech-logo js-logo">
                      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="24" height="24" rx="4" fill="#F7DF1E"/>
                        <path d="M16.5 12.5C16.5 11.5 15.5 10.5 14.5 10.5H12.5V8.5H16.5V6.5H10.5V16.5H16.5V14.5H12.5V12.5H14.5C15.5 12.5 16.5 13.5 16.5 14.5V16.5C16.5 17.5 15.5 18.5 14.5 18.5H10.5V20.5H14.5C16.5 20.5 18.5 18.5 18.5 16.5V14.5C18.5 12.5 16.5 10.5 14.5 10.5H12.5V8.5H14.5C16.5 8.5 18.5 10.5 18.5 12.5V14.5C18.5 16.5 16.5 18.5 14.5 18.5H10.5V20.5H14.5C16.5 20.5 18.5 18.5 18.5 16.5V14.5C18.5 12.5 16.5 10.5 14.5 10.5Z" fill="#000"/>
                      </svg>
                    </div>
                    <span>JavaScript</span>
                  </div>
                </div>
                <div className="col-md-2 col-4 mb-3">
                  <div className="tech-item">
                    <i className="bi bi-bootstrap tech-icon"></i>
                    <span>Bootstrap</span>
                  </div>
                </div>
                <div className="col-md-2 col-4 mb-3">
                  <div className="tech-item">
                    <i className="bi bi-router tech-icon"></i>
                    <span>React Router</span>
                  </div>
                </div>
                <div className="col-md-2 col-4 mb-3">
                  <div className="tech-item">
                    <i className="bi bi-cloud tech-icon"></i>
                    <span>REST API</span>
                  </div>
                </div>
                <div className="col-md-2 col-4 mb-3">
                  <div className="tech-item">
                    <i className="bi bi-palette tech-icon"></i>
                    <span>CSS3</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="row mb-5">
          <div className="col-12">
            <h2 className="text-center mb-5 text-dark">Meet Our Team</h2>
          </div>
          <div className="col-lg-3 col-md-6 mb-4">
            <div className="team-member-card">
              <div className="team-member-avatar">
                <i className="bi bi-person-circle"></i>
              </div>
              <h5 className="team-member-name">Sarah Johnson</h5>
              <p className="team-member-role">Lead Developer</p>
              <p className="team-member-bio">
                Full-stack developer with 8+ years of experience in React and Node.js. 
                Passionate about creating intuitive user experiences.
              </p>
              <div className="team-member-social">
                <a href="#" className="social-link-small"><i className="bi bi-linkedin"></i></a>
                <a href="#" className="social-link-small"><i className="bi bi-github"></i></a>
                <a href="#" className="social-link-small"><i className="bi bi-twitter"></i></a>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6 mb-4">
            <div className="team-member-card">
              <div className="team-member-avatar">
                <i className="bi bi-person-circle"></i>
              </div>
              <h5 className="team-member-name">Michael Chen</h5>
              <p className="team-member-role">UI/UX Designer</p>
              <p className="team-member-bio">
                Creative designer focused on user-centered design. Expert in creating 
                beautiful and functional interfaces that users love.
              </p>
              <div className="team-member-social">
                <a href="#" className="social-link-small"><i className="bi bi-linkedin"></i></a>
                <a href="#" className="social-link-small"><i className="bi bi-dribbble"></i></a>
                <a href="#" className="social-link-small"><i className="bi bi-behance"></i></a>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6 mb-4">
            <div className="team-member-card">
              <div className="team-member-avatar">
                <i className="bi bi-person-circle"></i>
              </div>
              <h5 className="team-member-name">David Rodriguez</h5>
              <p className="team-member-role">Backend Developer</p>
              <p className="team-member-bio">
                Backend specialist with expertise in scalable architecture and database 
                design. Ensures TaskFlow runs smoothly and securely.
              </p>
              <div className="team-member-social">
                <a href="#" className="social-link-small"><i className="bi bi-linkedin"></i></a>
                <a href="#" className="social-link-small"><i className="bi bi-github"></i></a>
                <a href="#" className="social-link-small"><i className="bi bi-stack-overflow"></i></a>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6 mb-4">
            <div className="team-member-card">
              <div className="team-member-avatar">
                <i className="bi bi-person-circle"></i>
              </div>
              <h5 className="team-member-name">Emily Watson</h5>
              <p className="team-member-role">Product Manager</p>
              <p className="team-member-bio">
                Product strategist with a keen eye for user needs. Coordinates between 
                development and design to deliver exceptional features.
              </p>
              <div className="team-member-social">
                <a href="#" className="social-link-small"><i className="bi bi-linkedin"></i></a>
                <a href="#" className="social-link-small"><i className="bi bi-twitter"></i></a>
                <a href="#" className="social-link-small"><i className="bi bi-medium"></i></a>
              </div>
            </div>
          </div>
        </div>

        {/* Company Info Section */}
        <div className="row">
          <div className="col-lg-8 mx-auto text-center">
            <div className="team-card">
              <h3 className="mb-4">
                <i className="bi bi-people me-2 text-primary"></i>
                Our Mission
              </h3>
              <p className="lead text-muted">
                TaskFlow is developed by a passionate team of developers who believe 
                in creating tools that make life easier and more productive.
              </p>
              <p className="text-muted">
                We're constantly working to improve TaskFlow and add new features 
                based on user feedback and the latest web technologies.
              </p>
              <div className="mt-4">
                <a href="mailto:contact@taskflow.com" className="btn btn-outline-primary me-3">
                  <i className="bi bi-envelope me-2"></i>
                  Contact Us
                </a>
                <a href="https://github.com" className="btn btn-outline-dark">
                  <i className="bi bi-github me-2"></i>
                  View on GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AboutPage
