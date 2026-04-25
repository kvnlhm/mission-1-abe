import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        message: 'EduCourse API Server',
        version: '1.0.0',
        status: 'running',
        timestamp: new Date().toISOString(),
        endpoints: {
            auth: '/api/auth',
            kelas: '/api/kelas',
            course: '/api/course',
            upload: '/api/upload'
        }
    });
});

// Test endpoint
app.get('/api/test', (req, res) => {
    res.json({
        message: 'API is working!',
        method: req.method,
        url: req.url,
        timestamp: new Date().toISOString()
    });
});

// Import and use routes
import routes from './src/routes/index.js';
app.use('/api', routes);

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Error:', err.stack);
    res.status(500).json({ error: 'Internal Server Error' });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ 
        error: 'Not Found',
        message: `Cannot ${req.method} ${req.originalUrl}`,
        availableEndpoints: [
            'GET /',
            'GET /api/test',
            'GET /api/kelas',
            'POST /api/auth/register',
            'POST /api/auth/login'
        ]
    });
});

// Initialize email and start server
import { initializeEmailTransporter } from './src/config/email.js';

async function startServer() {
    try {
        await initializeEmailTransporter();
        console.log('✅ Email service initialized');
    } catch (error) {
        console.error('❌ Email initialization failed:', error.message);
    }

    app.listen(PORT, () => {
        console.log(`🚀 Server is running on port ${PORT}`);
        console.log('📝 Available Endpoints:');
        console.log('   GET  /                    - Server info');
        console.log('   GET  /api/test            - Test endpoint');
        console.log('   GET  /api/kelas           - Get all kelas');
        console.log('   POST /api/auth/register   - User registration');
        console.log('   POST /api/auth/login      - User login');
    });
}

startServer().catch(console.error);
