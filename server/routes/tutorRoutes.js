const express = require('express');
const router = express.Router();
const {
    registerTutor,
    addCourse,
    getAllCourses,
    getCourseById,
    enrollInCourse,
    getTutorDashboard,
    getTutorProfile,
    addComment,
    addRating,
    completeCourse,
    getLeaderboard,
    getRecommendations,
    getChatbotResponse,
    getLearnerDashboard
} = require('../controllers/tutorController');
const { protect } = require('../middleware/authMiddleware');

// Public routes
router.get('/all', getAllCourses);
router.get('/profile/:id', getTutorProfile);
router.get('/:id', getCourseById);
router.get('/leaderboard/data', getLeaderboard);
router.post('/chatbot', getChatbotResponse);

// Protected routes
router.post('/register', protect, registerTutor);
router.post('/add', protect, addCourse);
router.post('/:id/enroll', protect, enrollInCourse);
router.get('/dashboard/data', protect, getTutorDashboard);
router.post('/:id/comment', protect, addComment);
router.post('/:id/rate', protect, addRating);
router.post('/:id/complete', protect, completeCourse);
router.get('/recommendations', protect, getRecommendations);
router.get('/learner-dashboard/data', protect, getLearnerDashboard);

module.exports = router;
