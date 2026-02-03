const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
    tutorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    courseName: {
        type: String,
        required: [true, 'Please add a course name'],
    },
    category: {
        type: String,
        required: [true, 'Please select a category'],
        enum: ['Tech', 'Music', 'Design', 'Academics'],
    },
    description: {
        type: String,
        required: [true, 'Please add a description'],
    },
    learningPoints: {
        type: [String],
        default: [],
    },
    contactLink: {
        type: String,
        required: [true, 'Please add a contact method'],
    },
    imageUrl: {
        type: String,
        default: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop',
    },
    enrolledStudents: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    }],
    completedStudents: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    }],
    comments: [{
        userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        name: String,
        text: { type: String, required: true },
        createdAt: { type: Date, default: Date.now },
        replies: [{
            userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
            name: String,
            text: String,
            createdAt: { type: Date, default: Date.now }
        }]
    }],
    ratings: [{
        userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        stars: { type: Number, min: 1, max: 5 },
        createdAt: { type: Date, default: Date.now }
    }],
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Course', courseSchema);
