import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { createUser, getUserByEmail, getUserByUsername, getUserByVerificationToken, verifyUserEmail } from '../models/UserModel.js';
import { sendVerificationEmail } from '../config/email.js';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-key-change-in-production';

export const register = async (req, res) => {
    try {
        const { fullname, username, password, email } = req.body;
        
        if (!fullname || !username || !password || !email) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        const existingUserByEmail = await getUserByEmail(email);
        const existingUserByUsername = await getUserByUsername(username);
        
        if (existingUserByEmail) {
            return res.status(400).json({ message: 'Email already registered' });
        }
        
        if (existingUserByUsername) {
            return res.status(400).json({ message: 'Username already taken' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const verificationToken = uuidv4();
        
        const newUser = await createUser({
            fullname,
            username,
            email,
            password: hashedPassword,
            verificationToken,
            isVerified: false,
            role: 'student'
        });

        const emailSent = await sendVerificationEmail(email, verificationToken);
        if (!emailSent) {
            console.warn(`Failed to send verification email to ${email}`);
        }

        res.status(201).json({
            message: 'User registered successfully. Please check your email for verification.',
            user: { id: newUser.id, fullname: newUser.fullname, username: newUser.username, email: newUser.email }
        });
    } catch (error) {
        res.status(500).json({ message: 'Registration failed', error: error.message });
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        
        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required' });
        }

        const user = await getUserByEmail(email);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Invalid password' });
        }

        const token = jwt.sign(
            { id: user.id, email: user.email, username: user.username },
            JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.status(200).json({
            message: 'Login successful',
            token,
            user: { id: user.id, fullname: user.fullname, username: user.username, email: user.email, password: user.password }
        });
    } catch (error) {
        res.status(500).json({ message: 'Login failed', error: error.message });
    }
};

export const verifyEmail = async (req, res) => {
    try {
        const { token } = req.query;
        
        if (!token) {
            return res.status(400).json({ message: 'Verification token is required' });
        }

        const user = await getUserByVerificationToken(token);
        if (!user) {
            return res.status(400).json({ message: 'Invalid verification token' });
        }

        const success = await verifyUserEmail(token);
        if (!success) {
            return res.status(500).json({ message: 'Failed to verify email' });
        }

        res.status(200).json({ message: 'Email verified successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Email verification failed', error: error.message });
    }
};
