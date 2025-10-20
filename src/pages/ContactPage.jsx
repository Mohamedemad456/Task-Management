import { useState } from 'react'

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitStatus('success')
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      })
      
      // Reset status after 3 seconds
      setTimeout(() => {
        setSubmitStatus(null)
      }, 3000)
    }, 2000)
  }

  return (
    <div className="contact-page">
      <div className="container py-5">
        {/* Header Section */}
        <div className="row mb-5">
          <div className="col-lg-8 mx-auto text-center">
            <h1 className="page-title">Contact Us</h1>
            <p className="lead text-muted">
              Have a question, suggestion, or need help? We'd love to hear from you. 
              Send us a message and we'll respond as soon as possible.
            </p>
          </div>
        </div>

        <div className="row">
          {/* Contact Form */}
          <div className="col-lg-8">
            <div className="contact-form-card">
              <h3 className="mb-4 text-dark">
                <i className="bi bi-envelope me-2 text-primary"></i>
                Send us a Message
              </h3>
              
              {submitStatus === 'success' && (
                <div className="alert alert-success alert-dismissible fade show" role="alert">
                  <i className="bi bi-check-circle me-2"></i>
                  Thank you! Your message has been sent successfully. We'll get back to you soon.
                  <button 
                    type="button" 
                    className="btn-close" 
                    onClick={() => setSubmitStatus(null)}
                  ></button>
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="name" className="form-label">
                      <i className="bi bi-person me-1"></i>
                      Full Name
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label htmlFor="email" className="form-label">
                      <i className="bi bi-envelope me-1"></i>
                      Email Address
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="Enter your email"
                    />
                  </div>
                </div>
                
                <div className="mb-3">
                  <label htmlFor="subject" className="form-label">
                    <i className="bi bi-tag me-1"></i>
                    Subject
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="What's this about?"
                  />
                </div>
                
                <div className="mb-4">
                  <label htmlFor="message" className="form-label">
                    <i className="bi bi-chat-text me-1"></i>
                    Message
                  </label>
                  <textarea
                    className="form-control"
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="5"
                    required
                    placeholder="Tell us more about your inquiry..."
                  ></textarea>
                </div>
                
                <div className="text-center">
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Sending...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-send me-2"></i>
                        Send Message
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Contact Info */}
          <div className="col-lg-4">
            <div className="contact-info-card">
              <h4 className="mb-4 text-dark">
                <i className="bi bi-info-circle me-2 text-primary"></i>
                Get in Touch
              </h4>
              
              <div className="contact-item">
                <div className="contact-icon">
                  <i className="bi bi-envelope"></i>
                </div>
                <div className="contact-details">
                  <h6>Email</h6>
                  <p>contact@taskflow.com</p>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">
                  <i className="bi bi-telephone"></i>
                </div>
                <div className="contact-details">
                  <h6>Phone</h6>
                  <p>+1 (555) 123-4567</p>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">
                  <i className="bi bi-geo-alt"></i>
                </div>
                <div className="contact-details">
                  <h6>Address</h6>
                  <p>123 Productivity St.<br />Tech City, TC 12345</p>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">
                  <i className="bi bi-clock"></i>
                </div>
                <div className="contact-details">
                  <h6>Business Hours</h6>
                  <p>Mon - Fri: 9:00 AM - 6:00 PM<br />Sat: 10:00 AM - 4:00 PM</p>
                </div>
              </div>

              <div className="social-links mt-4">
                <h6 className="mb-3 text-dark">Follow Us</h6>
                <div className="d-flex gap-3">
                  <a href="#" className="social-link">
                    <i className="bi bi-twitter"></i>
                  </a>
                  <a href="#" className="social-link">
                    <i className="bi bi-facebook"></i>
                  </a>
                  <a href="#" className="social-link">
                    <i className="bi bi-linkedin"></i>
                  </a>
                  <a href="#" className="social-link">
                    <i className="bi bi-github"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="row mt-5">
          <div className="col-12">
            <h2 className="text-center mb-4 text-dark">Frequently Asked Questions</h2>
            <div className="accordion" id="faqAccordion">
              <div className="accordion-item">
                <h2 className="accordion-header" id="faq1">
                  <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapse1">
                    How do I get started with TaskFlow?
                  </button>
                </h2>
                <div id="collapse1" className="accordion-collapse collapse show" data-bs-parent="#faqAccordion">
                  <div className="accordion-body">
                    Getting started with TaskFlow is simple! Navigate to the Tasks page and click "Add New Task" 
                    to create your first task. You can set priorities (High, Medium, Low), add detailed descriptions, 
                    and track your progress. The interface is designed to be intuitive, so you'll be productive 
                    from day one.
                  </div>
                </div>
              </div>
              
              <div className="accordion-item">
                <h2 className="accordion-header" id="faq2">
                  <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse2">
                    Is TaskFlow free to use?
                  </button>
                </h2>
                <div id="collapse2" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                  <div className="accordion-body">
                    Yes! TaskFlow is completely free to use with no hidden costs or premium features. We believe 
                    in providing powerful task management tools without any cost barriers. All features including 
                    task creation, priority management, progress tracking, and analytics are available to everyone.
                  </div>
                </div>
              </div>
              
              <div className="accordion-item">
                <h2 className="accordion-header" id="faq3">
                  <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse3">
                    Can I sync my tasks across devices?
                  </button>
                </h2>
                <div id="collapse3" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                  <div className="accordion-body">
                    Absolutely! TaskFlow stores your tasks securely in the cloud, so you can access them from any 
                    device with an internet connection. Whether you're on your computer, tablet, or smartphone, 
                    your tasks will always be up-to-date and synchronized across all devices.
                  </div>
                </div>
              </div>

              <div className="accordion-item">
                <h2 className="accordion-header" id="faq4">
                  <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse4">
                    How do I organize my tasks by priority?
                  </button>
                </h2>
                <div id="collapse4" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                  <div className="accordion-body">
                    TaskFlow offers three priority levels: High, Medium, and Low. When creating a task, simply 
                    select the appropriate priority from the dropdown menu. You can also filter and sort your 
                    tasks by priority using the filter controls on the Tasks page. High priority tasks are 
                    highlighted in red, medium in yellow, and low in blue for easy visual identification.
                  </div>
                </div>
              </div>

              <div className="accordion-item">
                <h2 className="accordion-header" id="faq5">
                  <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse5">
                    Can I export my tasks?
                  </button>
                </h2>
                <div id="collapse5" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                  <div className="accordion-body">
                    Currently, TaskFlow focuses on providing the best in-browser experience. Export functionality 
                    is planned for future updates. Your data is always accessible through the web interface, 
                    and we're working on adding export options for CSV and PDF formats in upcoming releases.
                  </div>
                </div>
              </div>

              <div className="accordion-item">
                <h2 className="accordion-header" id="faq6">
                  <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse6">
                    Is my data secure?
                  </button>
                </h2>
                <div id="collapse6" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                  <div className="accordion-body">
                    Yes, your data security is our top priority. All data is encrypted in transit and at rest. 
                    We use industry-standard security practices and don't share your personal information with 
                    third parties. Your tasks are private to you and are only accessible through your account.
                  </div>
                </div>
              </div>

              <div className="accordion-item">
                <h2 className="accordion-header" id="faq7">
                  <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse7">
                    How do I delete completed tasks?
                  </button>
                </h2>
                <div id="collapse7" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                  <div className="accordion-body">
                    To delete a task, simply click the delete button (trash icon) on any task card. You'll be 
                    prompted to confirm the deletion. You can delete both completed and pending tasks. If you 
                    want to keep track of completed tasks, you can leave them as completed rather than deleting them.
                  </div>
                </div>
              </div>

              <div className="accordion-item">
                <h2 className="accordion-header" id="faq8">
                  <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse8">
                    Can I use TaskFlow offline?
                  </button>
                </h2>
                <div id="collapse8" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                  <div className="accordion-body">
                    TaskFlow is a web-based application that requires an internet connection to sync your data 
                    across devices. However, we're exploring offline capabilities for future updates. For now, 
                    you'll need an internet connection to access and manage your tasks.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactPage
