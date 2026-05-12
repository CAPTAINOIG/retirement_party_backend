const nodemailer = require('nodemailer');

class EmailService {
  constructor() {
    this.transporter = nodemailer.createTransport({
      service: process.env.EMAIL_SERVICE || 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
  }


  async sendRetirementPartyConfirmation(user) {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: user.email,
      subject: '🎉 Retirement Party Registration Confirmed!',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #2c3e50; text-align: center;">🎉 Retirement Party Registration</h2>
          
          <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #34495e; margin-top: 0;">Hello ${user.firstName}!</h3>
            
            <p>Thank you for registering for the retirement party! We're excited to celebrate with you.</p>
            
            <div style="background-color: white; padding: 15px; border-radius: 5px; margin: 15px 0;">
              <h4 style="color: #2c3e50; margin-top: 0;">Your Registration Details:</h4>
              <p><strong>Name:</strong> ${user.firstName} ${user.lastName}</p>
              <p><strong>Email:</strong> ${user.email}</p>
              <p><strong>Company:</strong> ${user.company}</p>
              <p><strong>Title:</strong> ${user.title}</p>
              <p><strong>Registered:</strong> ${new Date(user.registeredAt).toLocaleDateString()}</p>
            </div>
            
            <p>We'll send you more details about the event soon. Looking forward to seeing you there!</p>
            
            <p style="margin-top: 30px;">
              Best regards,<br>
              <strong>The Retirement Party Team</strong>
            </p>
          </div>
          
          <div style="text-align: center; color: #7f8c8d; font-size: 12px; margin-top: 30px;">
            <p>This is an automated message. Please do not reply to this email.</p>
          </div>
        </div>
      `
    };

    try {
      const result = await this.transporter.sendMail(mailOptions);
      return true;
    } catch (error) {
      if (error.code) {
        console.error(`❌ Error code:`, error.code);
      }
      return false;
    }
  }

  // Test email connection
  async testConnection() {
    try {
      await this.transporter.verify();
      console.log('✅ Email service connection verified');
      return true;
    } catch (error) {
      console.error('❌ Email service connection failed:', error);
      return false;
    }
  }
}

module.exports = new EmailService();