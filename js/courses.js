// Course data - fetched from backend API
let courseData = [];

document.addEventListener('DOMContentLoaded', function() {
    fetchCourses();
});

// Fetch courses from the backend
async function fetchCourses() {
    try {
        const response = await fetch('/api/courses');
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        courseData = await response.json();
        
        // After fetching data, initialize the course cards
        renderCourseCards();
        
        // Re-initialize filters since we added new elements
        if (typeof initCourseFilters === 'function') {
            initCourseFilters();
        }
    } catch (error) {
        console.error('Error fetching courses:', error);
        // Fallback or error display could go here
    }
}

// Function to render course cards
function renderCourseCards() {
    const coursesContainer = document.querySelector('.courses-grid');
    if (!coursesContainer) return;
    
    // Clear existing content (if any placeholders existed)
    coursesContainer.innerHTML = '';
    
    courseData.forEach(course => {
        const courseCard = createCourseCard(course);
        coursesContainer.appendChild(courseCard);
    });
    
    // Initialize event listeners for the new cards
    initCoursePreviewButtons();
}

// Function to create HTML for a course card
function createCourseCard(course) {
    const div = document.createElement('div');
    div.className = 'course-card';
    div.setAttribute('data-category', course.category);
    
    // Generate star rating HTML
    const starsHtml = generateStars(course.rating);
    
    // Check if image is absolute or relative
    let imagePath = course.image;
    // Only fix path if it's not a full URL (http/https)
    if (!imagePath.startsWith('http') && !imagePath.startsWith('assets/')) {
        // Assume it's in the assets/images folder if not specified
        // But for this project, images seem to be in root or handled specifically
        // Let's keep it as is if it works, or adjust based on earlier fixes
        // earlier fixes were to relative paths in the same dir or assets/images
    }
    
    div.innerHTML = `
        <div class="course-image">
            <img src="${imagePath}" alt="${course.title}">
            <div class="course-overlay">
                <button class="preview-btn" data-id="${course.id}">Preview Course</button>
            </div>
            ${course.popular ? '<span class="badge">Popular</span>' : ''}
        </div>
        <div class="course-content">
            <div class="course-meta">
                <span class="course-category">${capitalizeFirstLetter(course.category)}</span>
                <span class="course-level"><i class="fas fa-signal"></i> ${course.level}</span>
            </div>
            <h3 class="course-title">${course.title}</h3>
            <div class="course-instructor-small">
                <img src="assets/images/instructor.svg" alt="${course.instructor}">
                <span>${course.instructor}</span>
            </div>
            <div class="course-rating">
                <span class="rating-value">${course.rating}</span>
                <div class="stars">
                    ${starsHtml}
                </div>
                <span class="reviews">(${course.reviews})</span>
            </div>
            <div class="course-footer">
                <div class="price">
                    <span class="current-price">$${course.discountPrice}</span>
                    <span class="original-price">$${course.price}</span>
                </div>
                <button class="enroll-btn-small"><i class="fas fa-shopping-cart"></i></button>
            </div>
        </div>
    `;
    
    return div;
}

// Helper function to generate star rating HTML
function generateStars(rating) {
    let starsHtml = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            starsHtml += '<i class="fas fa-star"></i>';
        } else if (i - 0.5 <= rating) {
            starsHtml += '<i class="fas fa-star-half-alt"></i>';
        } else {
            starsHtml += '<i class="far fa-star"></i>';
        }
    }
    return starsHtml;
}

// Helper function to capitalize first letter
function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

// Initialize course preview buttons
function initCoursePreviewButtons() {
    const previewButtons = document.querySelectorAll('.preview-btn');
    const modal = document.getElementById('course-preview-modal');
    
    if (previewButtons.length && modal) {
        previewButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                const courseId = parseInt(this.getAttribute('data-id'));
                const course = courseData.find(c => c.id === courseId);
                
                if (course) {
                    populateCoursePreview(course);
                    modal.style.display = 'block';
                    document.body.style.overflow = 'hidden'; // Prevent scrolling
                }
            });
        });
    }
}

// Populate course preview modal with data
function populateCoursePreview(course) {
    const modal = document.getElementById('course-preview-modal');
    
    // Update basic info
    modal.querySelector('h3').textContent = course.title;
    modal.querySelector('.course-preview-details p').textContent = course.description;
    modal.querySelector('.instructor-info h4').textContent = course.instructor;
    
    // Update price
    modal.querySelector('.original-price').textContent = '$' + course.price;
    modal.querySelector('.discounted-price').textContent = '$' + course.discountPrice;
    
    // Update highlights (simplified for demo)
    // In a real app, you might map specific features to these highlights
}
