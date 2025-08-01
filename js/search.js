// Search functionality for the online education platform

let searchTimeout;

document.addEventListener('DOMContentLoaded', function() {
    initSearchFunctionality();
});

/**
 * Initialize search functionality
 */
function initSearchFunctionality() {
    // Add search input to the navigation
    addSearchInput();
    
    // Initialize search event listeners
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        // Add debounced input event listener
        searchInput.addEventListener('input', function(e) {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                const query = e.target.value.trim().toLowerCase();
                if (query.length >= 2) {
                    performSearch(query);
                } else {
                    hideSearchResults();
                }
            }, 300);
        });
        
        // Add focus event listener to show search results if input has value
        searchInput.addEventListener('focus', function(e) {
            const query = e.target.value.trim().toLowerCase();
            if (query.length >= 2) {
                performSearch(query);
            }
        });
        
        // Close search results when clicking outside
        document.addEventListener('click', function(e) {
            if (!e.target.closest('.search-container') && !e.target.closest('.search-results')) {
                hideSearchResults();
            }
        });
    }
}

/**
 * Add search input to the navigation
 */
function addSearchInput() {
    const navRight = document.querySelector('.nav-right');
    if (navRight) {
        // Create search container
        const searchContainer = document.createElement('div');
        searchContainer.className = 'search-container';
        
        // Create search input
        const searchInput = document.createElement('input');
        searchInput.type = 'text';
        searchInput.id = 'search-input';
        searchInput.placeholder = 'Search courses...';
        searchInput.className = 'search-input';
        
        // Create search icon
        const searchIcon = document.createElement('span');
        searchIcon.className = 'search-icon';
        searchIcon.innerHTML = '<i class="fas fa-search"></i>';
        
        // Create search results container
        const searchResults = document.createElement('div');
        searchResults.className = 'search-results';
        searchResults.id = 'search-results';
        searchResults.style.display = 'none';
        
        // Append elements
        searchContainer.appendChild(searchInput);
        searchContainer.appendChild(searchIcon);
        searchContainer.appendChild(searchResults);
        
        // Insert before auth buttons
        const authButtons = navRight.querySelector('.auth-buttons');
        if (authButtons) {
            navRight.insertBefore(searchContainer, authButtons);
        } else {
            navRight.appendChild(searchContainer);
        }
    }
}

/**
 * Perform search on courses
 * @param {string} query - Search query
 */
function performSearch(query) {
    if (!courseData) {
        console.error('Course data not available for search');
        return;
    }
    
    // Filter courses based on query
    const results = courseData.filter(course => {
        return (
            course.title.toLowerCase().includes(query) ||
            course.instructor.toLowerCase().includes(query) ||
            course.category.toLowerCase().includes(query) ||
            (course.description && course.description.toLowerCase().includes(query))
        );
    }).slice(0, 5); // Limit to 5 results
    
    displaySearchResults(results, query);
}

/**
 * Display search results
 * @param {Array} results - Search results
 * @param {string} query - Search query
 */
function displaySearchResults(results, query) {
    const searchResults = document.getElementById('search-results');
    if (!searchResults) return;
    
    // Clear previous results
    searchResults.innerHTML = '';
    
    if (results.length === 0) {
        searchResults.innerHTML = `<div class="no-results">No courses found for "${query}"</div>`;
        searchResults.style.display = 'block';
        return;
    }
    
    // Create results list
    const resultsList = document.createElement('ul');
    resultsList.className = 'results-list';
    
    results.forEach(course => {
        const resultItem = document.createElement('li');
        resultItem.className = 'result-item';
        
        // Create result content
        resultItem.innerHTML = `
            <div class="result-image">
                <img src="${course.image || 'img/courses/placeholder.jpg'}" alt="${course.title}">
            </div>
            <div class="result-info">
                <h4>${course.title}</h4>
                <p>${course.instructor} • ${course.category}</p>
                <div class="result-rating">
                    ${getStarRating(course.rating)}
                    <span>${course.rating.toFixed(1)} (${course.reviews} reviews)</span>
                </div>
                <div class="result-price">
                    ${course.discountPrice ? 
                        `<span class="original-price">$${course.price.toFixed(2)}</span>
                        <span class="discount-price">$${course.discountPrice.toFixed(2)}</span>` : 
                        `<span class="price">$${course.price.toFixed(2)}</span>`
                    }
                </div>
            </div>
        `;
        
        // Add click event to navigate to course
        resultItem.addEventListener('click', function() {
            // Open course preview modal
            const previewModal = document.getElementById('course-preview-modal');
            if (previewModal) {
                // Populate modal with course data
                populateCoursePreviewModal(course);
                
                // Show modal
                previewModal.classList.add('active');
                document.body.classList.add('modal-open');
                
                // Hide search results
                hideSearchResults();
            }
        });
        
        resultsList.appendChild(resultItem);
    });
    
    searchResults.appendChild(resultsList);
    searchResults.style.display = 'block';
}

/**
 * Populate course preview modal with course data
 * @param {Object} course - Course data
 */
function populateCoursePreviewModal(course) {
    const modal = document.getElementById('course-preview-modal');
    if (!modal) return;
    
    // Set course title
    const titleElement = modal.querySelector('.modal-title');
    if (titleElement) titleElement.textContent = course.title;
    
    // Set course image
    const imageElement = modal.querySelector('.course-preview-image img');
    if (imageElement) imageElement.src = course.image || 'img/courses/placeholder.jpg';
    
    // Set instructor
    const instructorElement = modal.querySelector('.instructor-name');
    if (instructorElement) instructorElement.textContent = course.instructor;
    
    // Set rating
    const ratingElement = modal.querySelector('.course-rating');
    if (ratingElement) {
        ratingElement.innerHTML = `
            ${getStarRating(course.rating)}
            <span>${course.rating.toFixed(1)} (${course.reviews} reviews)</span>
        `;
    }
    
    // Set students count
    const studentsElement = modal.querySelector('.enrolled-students');
    if (studentsElement) studentsElement.textContent = `${course.students} students`;
    
    // Set course description
    const descriptionElement = modal.querySelector('.course-description');
    if (descriptionElement) descriptionElement.textContent = course.description || '';
    
    // Set course features/highlights
    const featuresElement = modal.querySelector('.course-highlights ul');
    if (featuresElement && course.features) {
        featuresElement.innerHTML = '';
        course.features.forEach(feature => {
            const li = document.createElement('li');
            li.innerHTML = `<i class="fas fa-check"></i> ${feature}`;
            featuresElement.appendChild(li);
        });
    }
    
    // Set price
    const priceElement = modal.querySelector('.course-price .price');
    if (priceElement) {
        if (course.discountPrice) {
            priceElement.innerHTML = `
                <span class="original-price">$${course.price.toFixed(2)}</span>
                <span class="discount-price">$${course.discountPrice.toFixed(2)}</span>
            `;
        } else {
            priceElement.innerHTML = `<span>$${course.price.toFixed(2)}</span>`;
        }
    }
}

/**
 * Hide search results
 */
function hideSearchResults() {
    const searchResults = document.getElementById('search-results');
    if (searchResults) {
        searchResults.style.display = 'none';
    }
}