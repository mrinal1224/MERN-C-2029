const http = require('http')

const myServer = http.createServer((req , res)=>{
   switch(req.url){
    case '/' : 
    res.end('Welocome to my Server')
    break;
    case '/about' : 
    res.end('This is my About Page')
    break;
    case '/contact' : 
    res.end(`<!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Contact Us</title>
      <style>
        :root {
          --primary-color: #2563eb;
          --primary-hover: #1d4ed8;
          --bg-color: #f8fafc;
          --card-bg: #ffffff;
          --text-main: #1e293b;
          --text-muted: #64748b;
          --border-color: #e2e8f0;
        }
    
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
          font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }
    
        body {
          background-color: var(--bg-color);
          color: var(--text-main);
          line-height: 1.6;
          padding: 2rem 1rem;
        }
    
        .contact-container {
          max-width: 1000px;
          margin: 0 auto;
          background: var(--card-bg);
          border-radius: 12px;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);
          overflow: hidden;
          display: grid;
          grid-template-columns: 1fr;
        }
    
        @media (min-width: 768px) {
          .contact-container {
            grid-template-columns: 1fr 1.5fr;
          }
        }
    
        /* Contact Info Panel */
        .contact-info {
          background-color: var(--primary-color);
          color: #ffffff;
          padding: 2.5rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
    
        .contact-info h2 {
          font-size: 1.75rem;
          margin-bottom: 0.75rem;
        }
    
        .contact-info p {
          color: #e0e7ff;
          margin-bottom: 2rem;
        }
    
        .info-item {
          display: flex;
          align-items: flex-start;
          margin-bottom: 1.25rem;
        }
    
        .info-item svg {
          width: 20px;
          height: 20px;
          margin-right: 1rem;
          flex-shrink: 0;
          fill: currentColor;
        }
    
        /* Contact Form Panel */
        .contact-form {
          padding: 2.5rem;
        }
    
        .contact-form h2 {
          font-size: 1.75rem;
          margin-bottom: 1.5rem;
        }
    
        .form-group {
          margin-bottom: 1.25rem;
        }
    
        .form-group label {
          display: block;
          font-size: 0.875rem;
          font-weight: 500;
          margin-bottom: 0.5rem;
        }
    
        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: 0.75rem;
          border: 1px solid var(--border-color);
          border-radius: 6px;
          font-size: 1rem;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
    
        .form-group input:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: var(--primary-color);
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
        }
    
        .submit-btn {
          width: 100%;
          padding: 0.85rem;
          background-color: var(--primary-color);
          color: white;
          border: none;
          border-radius: 6px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: background-color 0.2s;
        }
    
        .submit-btn:hover {
          background-color: var(--primary-hover);
        }
      </style>
    </head>
    <body>
    
      <main class="contact-container">
        <!-- Contact Info Section -->
        <section class="contact-info">
          <div>
            <h2>Get in Touch</h2>
            <p>Have questions or need assistance? Fill out the form or reach us directly using the information below.</p>
            
            <div class="info-item">
              <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
              <div>
                <strong>Address</strong>
                <p style="margin: 0; color: #e0e7ff;">123 Market Street, Suite 400<br>San Francisco, CA 94105</p>
              </div>
            </div>
    
            <div class="info-item">
              <svg viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
              <div>
                <strong>Email</strong>
                <p style="margin: 0; color: #e0e7ff;">support@example.com</p>
              </div>
            </div>
    
            <div class="info-item">
              <svg viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
              <div>
                <strong>Phone</strong>
                <p style="margin: 0; color: #e0e7ff;">+1 (555) 019-2834</p>
              </div>
            </div>
          </div>
        </section>
    
        <!-- Form Section -->
        <section class="contact-form">
          <h2>Send a Message</h2>
          <form action="#" method="POST">
            <div class="form-group">
              <label for="name">Full Name</label>
              <input type="text" id="name" name="name" placeholder="John Doe" required>
            </div>
    
            <div class="form-group">
              <label for="email">Email Address</label>
              <input type="email" id="email" name="email" placeholder="john@example.com" required>
            </div>
    
            <div class="form-group">
              <label for="subject">Subject</label>
              <input type="text" id="subject" name="subject" placeholder="How can we help?" required>
            </div>
    
            <div class="form-group">
              <label for="message">Message</label>
              <textarea id="message" name="message" rows="5" placeholder="Your message here..." required></textarea>
            </div>
    
            <button type="submit" class="submit-btn">Send Message</button>
          </form>
        </section>
      </main>
    
    </body>
    </html>`)
    break;
   }
})



myServer.listen(8000 , ()=>{
    console.log('Server Started at port 8000')
})