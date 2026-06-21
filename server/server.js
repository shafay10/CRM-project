const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { errorHandler } = require('./src/middlewares/errorMiddleware');
const authRoutes = require('./src/routes/authRoutes');
const userRoutes = require('./src/routes/userRoutes');
const leadRoutes = require('./src/routes/leadRoutes');
const followupRoutes = require('./src/routes/followupRoutes');
const activityRoutes = require('./src/routes/activityRoutes');

const path = require('path');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/leads', leadRoutes);
app.use('/api/followups', followupRoutes);
app.use('/api/activities', activityRoutes);

// Serve Static Files (Frontend)
app.use(express.static(path.resolve(__dirname, '..', 'client', 'dist')));

// Catch-all route to serve React app for any non-API route
app.get('/test-index', (req, res) => {
    res.send({ path: path.resolve(__dirname, '..', 'client', 'dist', 'index.html') });
});
// Catch-all route to serve React app for any non-API route
app.use((req, res, next) => {
    if (req.url.startsWith('/api')) return next();
    res.sendFile('index.html', { root: path.resolve(__dirname, '..', 'client', 'dist') }, (err) => {
        if (err) {
            console.error(err);
            next(err);
        }
    });
});

// Error Handling Middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
