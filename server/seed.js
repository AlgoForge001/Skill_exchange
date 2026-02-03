const mongoose = require('mongoose');
const User = require('./models/User');
const Course = require('./models/Course');
const bcrypt = require('bcryptjs');

const MONGO_URI = 'mongodb://localhost:27017/skill-exchange';

const courses = [
    {
        courseName: "Advanced React Patterns",
        category: "Tech",
        description: "Master Render Props, HOCs, and Compound Components.",
        learningPoints: ["Hooks", "Performance", "Patterns"],
        contactLink: "https://t.me/react_pro",
        imageUrl: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop"
    },
    {
        courseName: "Python for Data Science",
        category: "Tech",
        description: "Learn NumPy, Pandas, and Matplotlib from scratch.",
        learningPoints: ["Analysis", "Visualization", "Cleaning"],
        contactLink: "https://t.me/data_wiz",
        imageUrl: "https://images.unsplash.com/photo-1551288049-bbbda536ad0a?w=800&auto=format&fit=crop"
    },
    {
        courseName: "UI/UX Fundamentals",
        category: "Design",
        description: "Understand typography, color theory, and wireframing.",
        learningPoints: ["Figma", "Accessibility", "Color"],
        contactLink: "https://t.me/design_hub",
        imageUrl: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&auto=format&fit=crop"
    },
    {
        courseName: "Classical Guitar 101",
        category: "Music",
        description: "Learn to read sheet music and basic fingerstyle.",
        learningPoints: ["Reading", "Fingerstyle", "Rhythm"],
        contactLink: "https://t.me/guitar_hero",
        imageUrl: "https://images.unsplash.com/photo-1525201548942-d8b8bb66ec70?w=800&auto=format&fit=crop"
    },
    {
        courseName: "Calculus III Prep",
        category: "Academics",
        description: "Deep dive into multivariable calculus and vector fields.",
        learningPoints: ["Vectors", "Partial Derivatives", "Integration"],
        contactLink: "https://t.me/math_master",
        imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&auto=format&fit=crop"
    },
    {
        courseName: "Node.js Microservices",
        category: "Tech",
        description: "Build scalable backends with Express and Docker.",
        learningPoints: ["Docker", "Scaling", "API Design"],
        contactLink: "https://t.me/node_ninja",
        imageUrl: "https://images.unsplash.com/photo-1558494949-ef01091e1c48?w=800&auto=format&fit=crop"
    },
    {
        courseName: "Branding for Startups",
        category: "Design",
        description: "How to build a visual identity that resonates.",
        learningPoints: ["Logo Design", "Strategy", "Identity"],
        contactLink: "https://t.me/brand_boss",
        imageUrl: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&auto=format&fit=crop"
    },
    {
        courseName: "Jazz Piano Basics",
        category: "Music",
        description: "Introduction to improvisation and swing rhythm.",
        learningPoints: ["Improvisation", "Chords", "Swing"],
        contactLink: "https://t.me/jazz_keys",
        imageUrl: "https://images.unsplash.com/photo-1520529618104-6330ca0607d7?w=800&auto=format&fit=crop"
    },
    {
        courseName: "Organic Chemistry II",
        category: "Academics",
        description: "Mastering reaction mechanisms and synthesis.",
        learningPoints: ["Mechanisms", "NMR", "IR"],
        contactLink: "https://t.me/chem_genius",
        imageUrl: "https://images.unsplash.com/photo-1532187863486-abf85865999d?w=800&auto=format&fit=crop"
    },
    {
        courseName: "Fullstack Next.js",
        category: "Tech",
        description: "The ultimate guide to SSR, SSG, and App Router.",
        learningPoints: ["Next.js", "Tailwind", "Prisma"],
        contactLink: "https://t.me/next_dev",
        imageUrl: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&auto=format&fit=crop"
    },
    {
        courseName: "Drums: Rock Beats",
        category: "Music",
        description: "Developing solid timing and powerful grooves.",
        learningPoints: ["Timing", "Grooves", "Fills"],
        contactLink: "https://t.me/drum_king",
        imageUrl: "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=800&auto=format&fit=crop"
    },
    {
        courseName: "Motion Graphics in AE",
        category: "Design",
        description: "Learn keyframes, easing, and visual effects.",
        learningPoints: ["After Effects", "Easing", "Compositing"],
        contactLink: "https://t.me/motion_pro",
        imageUrl: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop"
    },
    {
        courseName: "Linear Algebra",
        category: "Academics",
        description: "Matrices, vectors, and eigenvalues explained.",
        learningPoints: ["Matrices", "Eigenvalues", "Spaces"],
        contactLink: "https://t.me/linalg_lab",
        imageUrl: "https://images.unsplash.com/photo-1543286386-2167bb41c82b?w=800&auto=format&fit=crop"
    },
    {
        courseName: "DevOps with AWS",
        category: "Tech",
        description: "Deploy apps using CI/CD and cloud infra.",
        learningPoints: ["CI/CD", "AWS", "Terraform"],
        contactLink: "https://t.me/cloud_crew",
        imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop"
    },
    {
        courseName: "Illustration for Beginners",
        category: "Design",
        description: "Learn to draw characters and environments.",
        learningPoints: ["Drawing", "Color", "Composition"],
        contactLink: "https://t.me/art_club",
        imageUrl: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&auto=format&fit=crop"
    },
    {
        courseName: "Music Theory I",
        category: "Music",
        description: "Scales, chords, and interval training basics.",
        learningPoints: ["Scales", "Chords", "Ear Training"],
        contactLink: "https://t.me/theory_tutor",
        imageUrl: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=800&auto=format&fit=crop"
    },
    {
        courseName: "Discrete Mathematics",
        category: "Academics",
        description: "Logic, sets, and graph theory for CS.",
        learningPoints: ["Logic", "Graphs", "Sets"],
        contactLink: "https://t.me/cs_math",
        imageUrl: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800&auto=format&fit=crop"
    },
    {
        courseName: "Cybersecurity Basics",
        category: "Tech",
        description: "Introduction to ethical hacking and networking.",
        learningPoints: ["Hacking", "Security", "Linux"],
        contactLink: "https://t.me/cyber_safe",
        imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop"
    },
    {
        courseName: "Logo Design Masterclass",
        category: "Design",
        description: "From sketch to vector: a complete workflow.",
        learningPoints: ["Vector", "Branding", "Illustrator"],
        contactLink: "https://t.me/logo_lab",
        imageUrl: "https://images.unsplash.com/photo-1572044162444-ad60f128bde2?w=800&auto=format&fit=crop"
    },
    {
        courseName: "Electronic Music Prod",
        category: "Music",
        description: "Produce beats and sound design in Ableton Live.",
        learningPoints: ["Ableton", "Sound Design", "Mixing"],
        contactLink: "https://t.me/beat_maker",
        imageUrl: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&auto=format&fit=crop"
    },
    {
        courseName: "Statistical Modeling",
        category: "Academics",
        description: "Regression, probability, and inference in R.",
        learningPoints: ["R", "Statistics", "Regression"],
        contactLink: "https://t.me/stat_pro",
        imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop"
    },
    {
        courseName: "Rust Web Development",
        category: "Tech",
        description: "Building high-performance APIs with Actix.",
        learningPoints: ["Rust", "Actix", "Performance"],
        contactLink: "https://t.me/rust_ace",
        imageUrl: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&auto=format&fit=crop"
    }
];

async function seed() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('Connected to MongoDB');

        // Get the demo tutor
        let tutor = await User.findOne({ email: 'tutor@demo.com' });
        if (!tutor) {
            console.log('Demo tutor not found. Please run the previous seed or register a tutor first.');
            process.exit(1);
        }

        // Clean up existing courses to avoid duplicates with empty image fields
        await Course.deleteMany({ tutorId: tutor._id });
        console.log('Cleared existing demo courses');

        // Add courses with images
        for (const c of courses) {
            await Course.create({
                ...c,
                tutorId: tutor._id
            });
            console.log(`Added course: ${c.courseName}`);
        }

        console.log('Visual seeding complete! 🖼️🚀');
        process.exit();
    } catch (err) {
        console.error('Seeding failed:', err);
        process.exit(1);
    }
}

seed();
