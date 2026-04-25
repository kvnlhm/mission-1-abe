import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();

let transporter;

async function initializeEmailTransporter() {
    try {
        console.log('📧 Using Gmail for email verification');
        
        if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
            throw new Error('EMAIL_USER and EMAIL_PASS must be set in .env file');
        }
        
        transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });
        
        console.log('✅ Gmail transporter configured successfully');
        console.log(`   From: ${process.env.EMAIL_USER}`);
        return null;
    } catch (error) {
        console.error('❌ Failed to initialize Gmail transporter:', error.message);
        console.log('\n📋 Setup Instructions:');
        console.log('1. Create .env file with:');
        console.log('   EMAIL_USER=your-email@gmail.com');
        console.log('   EMAIL_PASS=your-app-password');
        console.log('2. Enable 2FA on your Gmail account');
        console.log('3. Generate App Password from Google Account settings');
        console.log('4. Use App Password (not regular password)');
        throw error;
    }
}

async function sendVerificationEmail(email, verificationToken) {
    try {
        const verificationUrl = `http://localhost:3000/api/auth/verify-email?token=${verificationToken}`;
        
        const mailOptions = {
            from: '"EduCourse" <noreply@educourse.com>',
            to: email,
            subject: 'EduCourse - Email Verification',
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <h2 style="color: #333;">Email Verification</h2>
                    <p>Thank you for registering with EduCourse!</p>
                    <p>Please click the button below to verify your email address:</p>
                    <a href="${verificationUrl}" style="display: inline-block; padding: 12px 24px; background-color: #007bff; color: white; text-decoration: none; border-radius: 4px; margin: 20px 0;">Verify Email</a>
                    <p>Or copy and paste this link into your browser:</p>
                    <p style="word-break: break-all; color: #666;">${verificationUrl}</p>
                    <p>This link will expire in 24 hours.</p>
                    <p>If you didn't create an account, please ignore this email.</p>
                </div>
            `
        };

        const result = await transporter.sendMail(mailOptions);
        console.log(`✅ Verification email sent to ${email}`);
        console.log(`   Message ID: ${result.messageId}`);
        console.log(`   📧 Check your inbox for the verification email`);
        
        return true;
    } catch (error) {
        console.error('❌ Error sending verification email:', error);
        return false;
    }
}

export { initializeEmailTransporter, sendVerificationEmail };
