const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs').promises;

const app = express();
const PORT = process.env.PORT || 3000;
const USERS_FILE = path.join(__dirname, 'users.json');

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname)));

// Helper function to read users
async function getUsers() {
    try {
        const data = await fs.readFile(USERS_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        // If file doesn't exist, return empty array
        return [];
    }
}

// Helper function to save users
async function saveUsers(users) {
    await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2));
}

// Course Data
const courseData = [
    {
        id: 1,
        title: "Web Development Bootcamp",
        instructor: "John Smith",
        category: "development",
        level: "Beginner",
        rating: 4.8,
        reviews: 2547,
        students: 15420,
        price: 89.99,
        discountPrice: 49.99,
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
        description: "Learn web development from scratch. This comprehensive bootcamp covers HTML, CSS, JavaScript, React, Node.js and more.",
        features: [
            "60+ hours of video content",
            "100+ coding exercises",
            "5 real-world projects",
            "Lifetime access",
            "Certificate of completion"
        ],
        popular: true
    },
    {
        id: 2,
        title: "Business Analytics & Intelligence",
        instructor: "Sarah Johnson",
        category: "business",
        level: "Intermediate",
        rating: 4.7,
        reviews: 1823,
        students: 12350,
        price: 94.99,
        discountPrice: 54.99,
        image: "business-analytics-concept-on-double-exposure-background-RGM4TX.jpg",
        description: "Master data analysis techniques and business intelligence tools to make data-driven decisions for your organization.",
        features: [
            "45+ hours of video content",
            "Real business case studies",
            "Excel, Tableau & Power BI training",
            "Data visualization techniques",
            "Certificate of completion"
        ],
        popular: true
    },
    {
        id: 3,
        title: "UI/UX Design Masterclass",
        instructor: "Michael Chen",
        category: "design",
        level: "All Levels",
        rating: 4.9,
        reviews: 2105,
        students: 9870,
        price: 79.99,
        discountPrice: 39.99,
        image: "ui-ux-design.png",
        description: "Learn to create beautiful and functional user interfaces. Master the principles of UX research, wireframing, prototyping and more.",
        features: [
            "50+ hours of video content",
            "Figma & Adobe XD tutorials",
            "10 UI/UX projects",
            "Design portfolio guidance",
            "Certificate of completion"
        ],
        popular: true
    },
    {
        id: 4,
        title: "Digital Marketing Strategy",
        instructor: "Emily Rodriguez",
        category: "marketing",
        level: "Intermediate",
        rating: 4.6,
        reviews: 1456,
        students: 8790,
        price: 69.99,
        discountPrice: 34.99,
        image: "R (1).jpg",
        description: "Develop comprehensive digital marketing strategies. Learn SEO, social media marketing, content marketing, email campaigns and more.",
        features: [
            "40+ hours of video content",
            "Marketing campaign templates",
            "Analytics & tracking setup",
            "Real-world case studies",
            "Certificate of completion"
        ],
        popular: true
    },
    {
        id: 5,
        title: "Python for Data Science",
        instructor: "David Wilson",
        category: "development",
        level: "Intermediate",
        rating: 4.8,
        reviews: 1987,
        students: 11250,
        price: 84.99,
        discountPrice: 44.99,
        image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
        description: "Master Python for data analysis, visualization, and machine learning. Learn pandas, NumPy, Matplotlib, scikit-learn and more.",
        features: [
            "55+ hours of video content",
            "Jupyter notebook tutorials",
            "8 data science projects",
            "Real-world datasets",
            "Certificate of completion"
        ],
        popular: false
    },
    {
        id: 6,
        title: "Financial Accounting Fundamentals",
        instructor: "Robert Taylor",
        category: "business",
        level: "Beginner",
        rating: 4.5,
        reviews: 1245,
        students: 7650,
        price: 64.99,
        discountPrice: 29.99,
        image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f",
        description: "Learn the fundamentals of financial accounting. Master balance sheets, income statements, cash flow analysis and more.",
        features: [
            "35+ hours of video content",
            "Accounting templates",
            "Financial statement analysis",
            "Excel for accounting",
            "Certificate of completion"
        ],
        popular: false
    },
    {
        id: 7,
        title: "Graphic Design Essentials",
        instructor: "Jessica Lee",
        category: "design",
        level: "Beginner",
        rating: 4.7,
        reviews: 1678,
        students: 9120,
        price: 74.99,
        discountPrice: 37.99,
        image: "https://images.unsplash.com/photo-1626785774573-4b799315345d",
        description: "Master the fundamentals of graphic design. Learn composition, typography, color theory, and essential Adobe Creative Suite tools.",
        features: [
            "45+ hours of video content",
            "Adobe Photoshop & Illustrator tutorials",
            "12 design projects",
            "Design resource downloads",
            "Certificate of completion"
        ],
        popular: false
    },
    {
        id: 8,
        title: "Social Media Marketing Mastery",
        instructor: "Alex Thompson",
        category: "marketing",
        level: "All Levels",
        rating: 4.6,
        reviews: 1345,
        students: 8450,
        price: 59.99,
        discountPrice: 29.99,
        image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7",
        description: "Build effective social media marketing strategies. Master content creation, audience engagement, analytics, and paid advertising.",
        features: [
            "38+ hours of video content",
            "Platform-specific strategies",
            "Content calendar templates",
            "Ad campaign tutorials",
            "Certificate of completion"
        ],
        popular: false
    }
];

// Routes

// Get all courses
app.get('/api/courses', (req, res) => {
    res.json(courseData);
});

// Login
app.post('/api/login', async (req, res) => {
    const { email, password } = req.body;
    console.log('Login attempt:', email);
    
    if (!email || !password) {
        return res.status(400).json({ success: false, message: 'Email and password are required' });
    }
    
    try {
        const users = await getUsers();
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            // Don't send password back
            const { password, ...userWithoutPassword } = user;
            res.json({ success: true, message: 'Login successful', user: userWithoutPassword });
        } else {
            res.status(401).json({ success: false, message: 'Invalid email or password' });
        }
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
});

// Signup
app.post('/api/signup', async (req, res) => {
    const { fullname, email, password } = req.body;
    console.log('Signup attempt:', email);
    
    if (!fullname || !email || !password) {
        return res.status(400).json({ success: false, message: 'All fields are required' });
    }
    
    try {
        const users = await getUsers();
        
        // Check if user already exists
        if (users.some(u => u.email === email)) {
            return res.status(400).json({ success: false, message: 'User with this email already exists' });
        }
        
        const newUser = {
            id: Date.now(),
            name: fullname,
            email,
            password // In a real app, hash this!
        };
        
        users.push(newUser);
        await saveUsers(users);
        
        const { password: _, ...userWithoutPassword } = newUser;
        res.json({ success: true, message: 'Signup successful', user: userWithoutPassword });
    } catch (error) {
        console.error('Signup error:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
});

// Newsletter
app.post('/api/newsletter', (req, res) => {
    const { email } = req.body;
    console.log('Newsletter subscription:', email);
    if (email) {
        res.json({ success: true, message: 'Successfully subscribed to newsletter' });
    } else {
        res.status(400).json({ success: false, message: 'Email is required' });
    }
});

// Serve index.html for root
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
