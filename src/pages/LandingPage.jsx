import { Link } from 'react-router-dom'

const LandingPage = () => {
  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center min-vh-100">
            <div className="col-lg-6">
              <div className="hero-content">
                <h1 className="hero-title">
                  Welcome to <span className="text-gradient">TaskFlow</span>
                </h1>
                <p className="hero-subtitle">
                  The modern task management system that helps you stay organized, 
                  focused, and productive. Manage your tasks with style and efficiency.
                </p>
                <div className="hero-buttons">
                  <Link to="/tasks" className="btn btn-primary btn-lg me-3">
                    <i className="bi bi-rocket-takeoff me-2"></i>
                    Get Started
                  </Link>
                  <Link to="/about" className="btn btn-outline-light btn-lg">
                    <i className="bi bi-info-circle me-2"></i>
                    Learn More
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="hero-image">
                <div className="floating-card">
                  <i className="bi bi-check2-square"></i>
                  <h5>Task Management</h5>
                  <p>Organize your tasks efficiently</p>
                </div>
                <div className="floating-card delay-1">
                  <i className="bi bi-graph-up"></i>
                  <h5>Track Progress</h5>
                  <p>Monitor your productivity</p>
                </div>
                <div className="floating-card delay-2">
                  <i className="bi bi-star"></i>
                  <h5>Priority Focus</h5>
                  <p>Focus on what matters most</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="section-title">Why Choose TaskFlow?</h2>
            <p className="section-subtitle">Modern features designed for productivity</p>
          </div>
          
          <div className="row">
            <div className="col-md-4 mb-4">
              <div className="feature-card">
                <div className="feature-icon">
                  <i className="bi bi-lightning-charge"></i>
                </div>
                <h4>Lightning Fast</h4>
                <p>Quick and responsive interface that keeps up with your pace</p>
              </div>
            </div>
            
            <div className="col-md-4 mb-4">
              <div className="feature-card">
                <div className="feature-icon">
                  <i className="bi bi-shield-check"></i>
                </div>
                <h4>Secure & Reliable</h4>
                <p>Your data is safe with our secure cloud storage</p>
              </div>
            </div>
            
            <div className="col-md-4 mb-4">
              <div className="feature-card">
                <div className="feature-icon">
                  <i className="bi bi-phone"></i>
                </div>
                <h4>Mobile Ready</h4>
                <p>Access your tasks from any device, anywhere</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="section-title">What Our Users Say</h2>
            <p className="section-subtitle">Don't just take our word for it - hear from our satisfied users</p>
          </div>
          
          <div className="row">
            <div className="col-lg-4 mb-4">
              <div className="testimonial-card">
                <div className="testimonial-content">
                  <div className="stars">
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                  </div>
                  <p className="testimonial-text">
                    "TaskFlow has completely transformed how I manage my daily tasks. The interface is intuitive 
                    and the priority system helps me focus on what's truly important. I've never been more organized!"
                  </p>
                </div>
                <div className="testimonial-author">
                  <div className="author-avatar">
                    <i className="bi bi-person-circle"></i>
                  </div>
                  <div className="author-info">
                    <h6 className="author-name">Jessica Martinez</h6>
                    <p className="author-title">Project Manager</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="col-lg-4 mb-4">
              <div className="testimonial-card">
                <div className="testimonial-content">
                  <div className="stars">
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                  </div>
                  <p className="testimonial-text">
                    "As a freelancer, I need to juggle multiple projects simultaneously. TaskFlow's filtering 
                    and sorting features make it easy to stay on top of everything. It's become an essential tool for my business."
                  </p>
                </div>
                <div className="testimonial-author">
                  <div className="author-avatar">
                    <i className="bi bi-person-circle"></i>
                  </div>
                  <div className="author-info">
                    <h6 className="author-name">Alex Thompson</h6>
                    <p className="author-title">Freelance Developer</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="col-lg-4 mb-4">
              <div className="testimonial-card">
                <div className="testimonial-content">
                  <div className="stars">
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                  </div>
                  <p className="testimonial-text">
                    "The clean design and smooth user experience make TaskFlow a joy to use. I love how I can 
                    quickly add tasks and see my progress at a glance. It's helped me become much more productive!"
                  </p>
                </div>
                <div className="testimonial-author">
                  <div className="author-avatar">
                    <i className="bi bi-person-circle"></i>
                  </div>
                  <div className="author-info">
                    <h6 className="author-name">Sarah Chen</h6>
                    <p className="author-title">Marketing Specialist</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section py-5">
        <div className="container">
          <div className="cta-card">
            <div className="row align-items-center">
              <div className="col-lg-8">
                <h3>Ready to boost your productivity?</h3>
                <p className="mb-0">Start managing your tasks today and experience the difference.</p>
              </div>
              <div className="col-lg-4 text-lg-end">
                <Link to="/tasks" className="btn btn-primary btn-lg">
                  <i className="bi bi-arrow-right me-2"></i>
                  Start Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default LandingPage
