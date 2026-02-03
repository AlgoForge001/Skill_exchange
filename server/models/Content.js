const mongoose = require('mongoose');

const contentSchema = new mongoose.Schema({
    courseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course',
        required: true,
    },
    title: {
        type: String,
        required: [true, 'Please add a content title'],
    },
    description: {
        type: String,
        default: '',
    },
    contentType: {
        type: String,
        required: true,
        enum: ['video', 'pdf', 'link', 'document'],
    },
    url: {
        type: String,
        required: [true, 'Please add a content URL'],
    },
    order: {
        type: Number,
        default: 0,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Content', contentSchema);
