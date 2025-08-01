// Course data - in a real application, this would come from a backend API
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
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f",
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
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5",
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
        image: "https://images.unsplash.com/photo-1533750349088-cd871a92f312",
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

// Function to dynamically load course cards
function loadCourses(container, courses, limit = null) {
    const courseContainer = document.querySelector(container);
    if (!courseContainer) return;
    
    // Clear existing content
    courseContainer.innerHTML = '';
    
    // Limit the number of courses if specified
    const coursesToShow = limit ? courses.slice(0, limit) : courses;
    
    // Create and append course cards
    coursesToShow.forEach(course => {
        const courseCard = document.createElement('div');
        courseCard.className = 'course-card';
        courseCard.setAttribute('data-category', course.category);
        
        // Calculate discount percentage
        const discountPercentage = Math.round((1 - course.discountPrice / course.price) * 100);
        
        courseCard.innerHTML = `
            <div class="course-image">
                <img src="${course.image}" alt="${course.title}">
                ${course.popular ? '<span class="popular-tag">Popular</span>' : ''}
                <span class="discount-tag">-${discountPercentage}%</span>
            </div>
            <div class="course-details">
                <div class="course-meta">
                    <span class="course-category">${course.category}</span>
                    <span class="course-level">${course.level}</span>
                </div>
                <h3 class="course-title">${course.title}</h3>
                <p class="course-instructor">By ${course.instructor}</p>
                <div class="course-rating">
                    <span class="stars">
                        ${getStarRating(course.rating)}
                    </span>
                    <span class="rating-value">${course.rating}</span>
                    <span class="reviews">(${course.reviews.toLocaleString()} reviews)</span>
                </div>
                <p class="course-students">${course.students.toLocaleString()} students</p>
                <div class="course-price">
                    <span class="discount-price">$${course.discountPrice}</span>
                    <span class="original-price">$${course.price}</span>
                </div>
                <button class="btn enroll-btn">Enroll Now</button>
                <button class="btn outline-btn preview-btn" data-modal="course-preview-modal">Preview</button>
            </div>
        `;
        
        courseContainer.appendChild(courseCard);
    });
    
    // Initialize course preview buttons
    initCoursePreviewButtons();
}

// Function to generate star rating HTML
function getStarRating(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    
    let starsHTML = '';
    
    // Add full stars
    for (let i = 0; i < fullStars; i++) {
        starsHTML += '<i class="fas fa-star"></i>';
    }
    
    // Add half star if needed
    if (halfStar) {
        starsHTML += '<i class="fas fa-star-half-alt"></i>';
    }
    
    // Add empty stars
    for (let i = 0; i < emptyStars; i++) {
        starsHTML += '<i class="far fa-star"></i>';
    }
    
    return starsHTML;
}

// Function to initialize course preview buttons
function initCoursePreviewButtons() {
    const previewButtons = document.querySelectorAll('.preview-btn');
    const previewModal = document.getElementById('course-preview-modal');
    const previewContent = previewModal ? previewModal.querySelector('.preview-content') : null;
    
    previewButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (!previewModal || !previewContent) return;
            
            const courseCard = this.closest('.course-card');
            const courseTitle = courseCard.querySelector('.course-title').textContent;
            const courseInstructor = courseCard.querySelector('.course-instructor').textContent;
            const courseImage = courseCard.querySelector('.course-image img').src;
            
            // Find the course data
            const course = courseData.find(c => c.title === courseTitle);
            
            if (course) {
                // Update preview modal content
                previewContent.innerHTML = `
                    <div class="preview-header">
                        <img src="${courseImage}" alt="${courseTitle}">
                        <div class="preview-overlay">
                            <h3>${courseTitle}</h3>
                            <p>${courseInstructor}</p>
                            <div class="preview-rating">
                                <span class="stars">${getStarRating(course.rating)}</span>
                                <span class="rating-value">${course.rating}</span>
                                <span class="reviews">(${course.reviews.toLocaleString()} reviews)</span>
                            </div>
                        </div>
                    </div>
                    <div class="preview-body">
                        <p class="preview-description">${course.description}</p>
                        <h4>What you'll learn:</h4>
                        <ul class="preview-features">
                            ${course.features.map(feature => `<li><i class="fas fa-check"></i> ${feature}</li>`).join('')}
                        </ul>
                        <div class="preview-cta">
                            <div class="preview-price">
                                <span class="discount-price">$${course.discountPrice}</span>
                                <span class="original-price">$${course.price}</span>
                            </div>
                            <button class="btn enroll-btn">Enroll Now</button>
                        </div>
                    </div>
                `;
            }
        });
    });
}

// Load popular courses on page load
document.addEventListener('DOMContentLoaded', function() {
    // Load popular courses
    const popularCourses = courseData.filter(course => course.popular);
    loadCourses('#popular-courses .course-grid', popularCourses);
    
    // Initialize course filters
    initCourseFilters();
});

// Course filtering functionality
function initCourseFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    if (filterButtons.length) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                
                // Add active class to clicked button
                this.classList.add('active');
                
                const filter = this.getAttribute('data-filter');
                let filteredCourses;
                
                if (filter === 'all') {
                    filteredCourses = courseData.filter(course => course.popular);
                } else {
                    filteredCourses = courseData.filter(course => course.category === filter && course.popular);
                }
                
                loadCourses('#popular-courses .course-grid', filteredCourses);
            });
        });
    }
}