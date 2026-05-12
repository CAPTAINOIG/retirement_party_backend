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

  async sendWelcomeEmail(email, username) {
    const Captain = "https://res.cloudinary.com/dbp6ovv7b/image/upload/v1715783819/tvf5apwj5bwmwf2qjfhh.png";
    
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Welcome to Captain Chat App",
      html: `
        <div style="background-color: rgb(4,48,64); padding: 20px; color: rgb(179,148,113); border-radius: 5px">
          <img src="${Captain}" alt="Captain Chat Logo" style="max-width: 150px; height: 130px; margin-bottom: 20px; margin-left: 300px;">
          <div style="text-align: center;">
            <p style="font-size: 18px;">Hello, ${username}!</p>
            <p style="font-size: 16px;">Welcome to Captain Chat App! We're thrilled that you've chosen to register with us.</p>
            <p style="font-size: 16px;">If you have any questions or need assistance, feel free to reach out.</p>
            <p style="font-size: 16px;">Thank you for joining us.</p>
            <p style="font-size: 16px;">Best regards,</p>
            <p style="font-size: 16px;">The Captain Chat App Team</p>
          </div>
        </div>
      `,
    };

    try {
      await this.transporter.sendMail(mailOptions);
      console.log(`📧 Welcome email sent to ${email}`);
    } catch (error) {
      console.error(`❌ Failed to send welcome email to ${email}:`, error);
      // Don't throw - email failure shouldn't break registration
    }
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
      await this.transporter.sendMail(mailOptions);
      console.log(`📧 Retirement party confirmation sent to ${user.email}`);
      return true;
    } catch (error) {
      console.error(`❌ Failed to send retirement party confirmation to ${user.email}:`, error);
      return false;
    }
  }
}

module.exports = new EmailService();