// Comprehensive test script to verify integration between courses.js and main.js
console.log('Test script loaded');

document.addEventListener('DOMContentLoaded', function() {
    // Test 1: Check if courseData is available from courses.js
    if (typeof courseData !== 'undefined') {
        console.log('✅ Test 1 Passed: courseData is available -', courseData.length, 'courses found');
    } else {
        console.error('❌ Test 1 Failed: courseData is not available - courses.js might not be loaded properly');
    }
    
    // Test 2: Check if main.js functions are available
    if (typeof initNavigation === 'function') {
        console.log('✅ Test 2 Passed: main.js functions are available');
    } else {
        console.error('❌ Test 2 Failed: main.js functions are not available');
    }
    
    // Test 3: Check if course filters are working
    const filterButtons = document.querySelectorAll('.course-filter');
    if (filterButtons.length > 0) {
        console.log('✅ Test 3 Passed:', filterButtons.length, 'course filter buttons found');
    } else {
        console.error('❌ Test 3 Failed: No course filter buttons found');
    }
    
    // Test 4: Check if course cards are loaded
    const courseCards = document.querySelectorAll('.course-card');
    if (courseCards.length > 0) {
        console.log('✅ Test 4 Passed:', courseCards.length, 'course cards found');
    } else {
        console.error('❌ Test 4 Failed: No course cards found');
    }
    
    // Test 5: Check if modal functionality is available
    const modals = document.querySelectorAll('.modal');
    if (modals.length > 0) {
        console.log('✅ Test 5 Passed:', modals.length, 'modals found');
    } else {
        console.error('❌ Test 5 Failed: No modals found');
    }
    
    // Test 6: Check if testimonial slider is available
    const testimonialSlider = document.querySelector('.testimonial-slider');
    if (testimonialSlider) {
        console.log('✅ Test 6 Passed: Testimonial slider found');
    } else {
        console.error('❌ Test 6 Failed: Testimonial slider not found');
    }
    
    // Test 7: Check if course preview buttons are working
    const previewButtons = document.querySelectorAll('.preview-btn');
    if (previewButtons.length > 0) {
        console.log('✅ Test 7 Passed:', previewButtons.length, 'preview buttons found');
    } else {
        console.error('❌ Test 7 Failed: No preview buttons found');
    }
    
    console.log('All tests completed');
});