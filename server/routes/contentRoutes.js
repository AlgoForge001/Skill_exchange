const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
    addContent,
    getContentByCourse,
    updateContent,
    deleteContent
} = require('../controllers/contentController');

// Course content routes
router.post('/courses/:courseId/content', protect, addContent);
router.get('/courses/:courseId/content', getContentByCourse);
router.put('/content/:contentId', protect, updateContent);
router.delete('/content/:contentId', protect, deleteContent);

module.exports = router;
