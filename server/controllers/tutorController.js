const User = require('../models/User');
const Course = require('../models/Course');

// @desc    Register user as tutor
// @route   POST /tutor/register
exports.registerTutor = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ message: 'User not found' });

        user.role = 'tutor';
        await user.save();

        res.json({ message: 'User role updated to tutor', role: user.role });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add a new course
// @route   POST /courses/add
exports.addCourse = async (req, res) => {
    const { courseName, category, description, learningPoints, contactLink } = req.body;
    try {
        if (req.user.role !== 'tutor') {
            return res.status(403).json({ message: 'Access denied. Tutors only.' });
        }

        const course = await Course.create({
            tutorId: req.user.id,
            courseName,
            category,
            description,
            learningPoints: Array.isArray(learningPoints) ? learningPoints : learningPoints.split(',').map(s => s.trim()),
            contactLink,
        });

        res.status(201).json({ message: 'Your course is now live 🎉', course });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all courses
// @route   GET /courses
exports.getAllCourses = async (req, res) => {
    try {
        const category = req.query.category;
        const query = category && category !== 'All' ? { category } : {};
        const courses = await Course.find(query).populate('tutorId', 'name');
        res.json(courses);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get course by ID
// @route   GET /courses/:id
exports.getCourseById = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id).populate('tutorId', 'name');
        if (!course) return res.status(404).json({ message: 'Course not found' });
        res.json(course);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Enroll in a course
// @route   POST /courses/:id/enroll
exports.enrollInCourse = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (!course) return res.status(404).json({ message: 'Course not found' });

        // Rule: Tutor cannot enroll in their own course
        if (course.tutorId.toString() === req.user.id) {
            return res.status(400).json({ message: 'You cannot enroll in your own course' });
        }

        // Rule: One user can enroll only once
        if (course.enrolledStudents.some(s => s.toString() === req.user.id)) {
            return res.status(400).json({ message: 'You are already enrolled in this course' });
        }

        course.enrolledStudents.push(req.user.id);
        await course.save();

        res.json({ message: 'You are successfully enrolled 🎉' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get Tutor Dashboard Data
// @route   GET /tutor/dashboard
exports.getTutorDashboard = async (req, res) => {
    try {
        if (req.user.role !== 'tutor') {
            return res.status(403).json({ message: 'Access denied' });
        }

        const courses = await Course.find({ tutorId: req.user.id });
        const totalEnrolled = courses.reduce((acc, curr) => acc + curr.enrolledStudents.length, 0);

        res.json({
            courses,
            totalCourses: courses.length,
            totalEnrolled
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get Tutor Profile
// @route   GET /tutor/:id
exports.getTutorProfile = async (req, res) => {
    try {
        const tutor = await User.findById(req.params.id).select('-password');
        if (!tutor || tutor.role !== 'tutor') {
            return res.status(404).json({ message: 'Tutor not found' });
        }

        const courses = await Course.find({ tutorId: tutor._id });

        // Calculate average rating across all courses
        let totalRating = 0;
        let ratingCount = 0;
        courses.forEach(c => {
            if (c.ratings) {
                c.ratings.forEach(r => {
                    totalRating += r.stars;
                    ratingCount++;
                });
            }
        });

        const avgRating = ratingCount > 0 ? (totalRating / ratingCount).toFixed(1) : 0;
        const totalStudents = courses.reduce((acc, curr) => acc + (curr.enrolledStudents ? curr.enrolledStudents.length : 0), 0);

        res.json({
            tutor,
            courses,
            stats: {
                totalCourses: courses.length,
                totalStudents,
                avgRating
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add comment to course
// @route   POST /courses/:id/comment
exports.addComment = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (!course) return res.status(404).json({ message: 'Course not found' });

        const comment = {
            userId: req.user.id,
            name: req.user.name,
            text: req.body.text
        };

        if (!course.comments) course.comments = [];
        course.comments.unshift(comment);
        await course.save();

        res.status(201).json({ message: 'Comment added', comments: course.comments });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add rating to course
// @route   POST /courses/:id/rate
exports.addRating = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (!course) return res.status(404).json({ message: 'Course not found' });

        // Rule: Only enrolled students can rate
        if (!course.enrolledStudents.some(s => s.toString() === req.user.id)) {
            return res.status(403).json({ message: 'Only enrolled students can rate this course' });
        }

        // Rule: One rating per user
        if (!course.ratings) course.ratings = [];
        const alreadyRated = course.ratings.find(r => r.userId.toString() === req.user.id);
        if (alreadyRated) {
            alreadyRated.stars = req.body.stars; // Update rating
        } else {
            course.ratings.push({
                userId: req.user.id,
                stars: req.body.stars
            });
        }

        await course.save();
        res.json({ message: 'Rating saved' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Mark course as completed
// @route   POST /courses/:id/complete
exports.completeCourse = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        const user = await User.findById(req.user.id);

        if (!course || !user) {
            return res.status(404).json({ message: 'Course or User not found' });
        }

        // Rule: Only enrolled students can complete
        if (!course.enrolledStudents.some(s => s.toString() === req.user.id)) {
            return res.status(403).json({ message: 'You must be enrolled to complete this course' });
        }

        // Check if already completed
        if (user.completedCourses.includes(course._id)) {
            return res.status(400).json({ message: 'Course already completed' });
        }

        // Logic: Add to completion lists
        user.completedCourses.push(course._id);
        course.completedStudents.push(user._id);

        // Generate Certificate Data
        const certId = `CERT-${course._id.toString().substring(0, 4)}-${user._id.toString().substring(0, 4)}-${Date.now()}`;
        user.certificates.push({
            courseId: course._id,
            certId: certId,
            issueDate: new Date()
        });

        // Update score
        // Update score
        user.learningScore += (course.learningPoints ? course.learningPoints.length : 0) * 10 || 50;

        await user.save();
        await course.save();

        res.json({
            message: 'Course completed! Certificate issued.',
            certId,
            learningScore: user.learningScore
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get Campus Leaderboard
// @route   GET /tutor/leaderboard
exports.getLeaderboard = async (req, res) => {
    try {
        // Top Tutors: Based on total students across all their courses
        const allCourses = await Course.find().populate('tutorId', 'name');
        const tutorStats = {};

        allCourses.forEach(course => {
            const tId = course.tutorId?._id;
            if (!tId) return;

            if (!tutorStats[tId]) {
                tutorStats[tId] = {
                    name: course.tutorId.name,
                    students: 0,
                    courses: 0,
                    totalRating: 0,
                    ratingCount: 0
                };
            }

            tutorStats[tId].students += course.enrolledStudents.length;
            tutorStats[tId].courses += 1;

            course.ratings.forEach(r => {
                tutorStats[tId].totalRating += r.stars;
                tutorStats[tId].ratingCount += 1;
            });
        });

        const topTutors = Object.values(tutorStats)
            .map(t => ({
                ...t,
                avgRating: t.ratingCount > 0 ? (t.totalRating / t.ratingCount).toFixed(1) : 5.0
            }))
            .sort((a, b) => b.students - a.students)
            .slice(0, 10);

        // Top Learners: Based on completedCourses array length
        const topLearners = await User.find({ role: 'learner' })
            .select('name completedCourses learningScore')
            .sort({ learningScore: -1 })
            .limit(10);

        res.json({ topTutors, topLearners });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get recommended courses for user
// @route   GET /tutor/recommendations
exports.getRecommendations = async (req, res) => {
    try {
        // Find categories of interest based on user activity

        // Find categories of interest
        const userCourses = await Course.find({
            $or: [
                { enrolledStudents: req.user.id },
                { completedStudents: req.user.id }
            ]
        }).catch(() => []);

        const interestingCategories = [...new Set(userCourses.map(c => c.category))];

        // Find courses in those categories not already joined
        const recommendations = await Course.find({
            category: { $in: interestingCategories.length > 0 ? interestingCategories : ['Tech', 'Design'] }, // Fallback to popular
            enrolledStudents: { $ne: req.user.id },
            tutorId: { $exists: true, $ne: null }
        }).populate('tutorId', 'name').limit(4).catch(() => []);

        res.json(recommendations || []);
    } catch (error) {
        console.error('Recommendations error:', error);
        res.status(200).json([]); // Return empty array instead of 500
    }
};

// @desc    Simulate AI Chatbot response
// @route   POST /tutor/chatbot
exports.getChatbotResponse = async (req, res) => {
    const { message } = req.body;
    const lowerMessage = message.toLowerCase();

    try {
        const allCourses = await Course.find().populate('tutorId', 'name');
        let response = "";
        let suggestions = [];

        if (lowerMessage.includes("coding") || lowerMessage.includes("tech") || lowerMessage.includes("programming")) {
            suggestions = allCourses.filter(c => c.category === 'Tech').slice(0, 2);
            response = "That's great! Since you're interested in tech, I recommend checking out these peer-led courses:";
        } else if (lowerMessage.includes("music") || lowerMessage.includes("guitar") || lowerMessage.includes("singing")) {
            suggestions = allCourses.filter(c => c.category === 'Music').slice(0, 2);
            response = "Awesome! For a creative soul like you, these music sessions are perfect:";
        } else if (lowerMessage.includes("design") || lowerMessage.includes("ui") || lowerMessage.includes("figma")) {
            suggestions = allCourses.filter(c => c.category === 'Design').slice(0, 2);
            response = "Design is a superpower! Check out these design workshops from our top student tutors:";
        } else {
            suggestions = allCourses.slice(0, 2);
            response = "I'm here to help! Based on your vibe, you might enjoy exploring these diverse skills:";
        }

        res.json({ response, suggestions });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get Learner Dashboard Data
// @route   GET /tutor/learner-dashboard
exports.getLearnerDashboard = async (req, res) => {
    try {
        const user = await User.findById(req.user.id)
            .populate({
                path: 'completedCourses',
                populate: { path: 'tutorId', select: 'name' }
            });

        if (!user) return res.status(404).json({ message: 'User not found' });

        // Find courses where user is enrolled (using inverse match)
        const enrolledCourses = await Course.find({
            enrolledStudents: req.user.id,
            completedStudents: { $ne: req.user.id } // Still in progress
        }).populate('tutorId', 'name');

        res.json({
            user: {
                name: user.name,
                learningScore: user.learningScore,
                certificates: user.certificates
            },
            enrolledCourses,
            completedCourses: user.completedCourses,
            totalEnrolled: enrolledCourses.length + user.completedCourses.length,
            totalCompleted: user.completedCourses.length
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
