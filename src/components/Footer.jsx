import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row">
          {/* Brand Section */}
          <div className="col-lg-4 mb-4">
            <div className="footer-brand">
              <Link to="/" className="footer-logo">
                <i className="bi bi-check2-square me-2"></i>
                TaskFlow
              </Link>
              <p className="footer-description">
                The modern task management system that helps you stay organized, 
                focused, and productive. Manage your tasks with style and efficiency.
              </p>
              <div className="social-links">
                <a href="#" className="social-link" aria-label="Twitter">
                  <i className="bi bi-twitter"></i>
                </a>
                <a href="#" className="social-link" aria-label="Facebook">
                  <i className="bi bi-facebook"></i>
                </a>
                <a href="#" className="social-link" aria-label="LinkedIn">
                  <i className="bi bi-linkedin"></i>
                </a>
                <a href="#" className="social-link" aria-label="GitHub">
                  <i className="bi bi-github"></i>
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6 mb-4">
            <h5 className="footer-title">Quick Links</h5>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/tasks">Tasks</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* Features */}
          <div className="col-lg-2 col-md-6 mb-4">
            <h5 className="footer-title">Features</h5>
            <ul className="footer-links">
              <li><a href="#task-creation">Task Creation</a></li>
              <li><a href="#priority-management">Priority Management</a></li>
              <li><a href="#progress-tracking">Progress Tracking</a></li>
              <li><a href="#analytics">Analytics</a></li>
            </ul>
          </div>

          {/* Support */}
          <div className="col-lg-2 col-md-6 mb-4">
            <h5 className="footer-title">Support</h5>
            <ul className="footer-links">
              <li><a href="#help">Help Center</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#tutorials">Tutorials</a></li>
              <li><a href="#community">Community</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-lg-2 col-md-6 mb-4">
            <h5 className="footer-title">Contact</h5>
            <div className="footer-contact">
              <div className="contact-item">
                <i className="bi bi-envelope"></i>
                <span>contact@taskflow.com</span>
              </div>
              <div className="contact-item">
                <i className="bi bi-telephone"></i>
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="contact-item">
                <i className="bi bi-geo-alt"></i>
                <span>123 Productivity St.<br />Tech City, TC 12345</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="footer-bottom">
          <div className="row align-items-center">
            <div className="col-md-6">
              <p className="copyright">
                © {new Date().getFullYear()} TaskFlow. All rights reserved.
              </p>
            </div>
            <div className="col-md-6">
              <div className="footer-legal">
                <a href="#privacy">Privacy Policy</a>
                <a href="#terms">Terms of Service</a>
                <a href="#cookies">Cookie Policy</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
