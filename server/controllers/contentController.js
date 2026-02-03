const Content = require('../models/Content');
const Course = require('../models/Course');

// @desc    Add content to a course
// @route   POST /courses/:courseId/content
exports.addContent = async (req, res) => {
    try {
        const { courseId } = req.params;
        const { title, description, contentType, url, order } = req.body;

        // Verify course exists and user is the tutor
        const course = await Course.findById(courseId);
        if (!course) {
            return res.status(404).json({ message: 'Course not found' });
        }

        if (course.tutorId.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized to add content to this course' });
        }

        const content = await Content.create({
            courseId,
            title,
            description,
            contentType,
            url,
            order: order || 0
        });

        res.status(201).json(content);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all content for a course
// @route   GET /courses/:courseId/content
exports.getContentByCourse = async (req, res) => {
    try {
        const { courseId } = req.params;

        const contents = await Content.find({ courseId }).sort({ order: 1, createdAt: 1 });
        res.json(contents);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update content
// @route   PUT /content/:contentId
exports.updateContent = async (req, res) => {
    try {
        const { contentId } = req.params;
        const { title, description, contentType, url, order } = req.body;

        const content = await Content.findById(contentId).populate('courseId');
        if (!content) {
            return res.status(404).json({ message: 'Content not found' });
        }

        // Verify user is the course tutor
        if (content.courseId.tutorId.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized to update this content' });
        }

        content.title = title || content.title;
        content.description = description !== undefined ? description : content.description;
        content.contentType = contentType || content.contentType;
        content.url = url || content.url;
        content.order = order !== undefined ? order : content.order;

        await content.save();
        res.json(content);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete content
// @route   DELETE /content/:contentId
exports.deleteContent = async (req, res) => {
    try {
        const { contentId } = req.params;

        const content = await Content.findById(contentId).populate('courseId');
        if (!content) {
            return res.status(404).json({ message: 'Content not found' });
        }

        // Verify user is the course tutor
        if (content.courseId.tutorId.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized to delete this content' });
        }

        await Content.findByIdAndDelete(contentId);
        res.json({ message: 'Content deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
