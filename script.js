// ===================================
// Initialize Application
// ===================================
// Runs when the DOM content is fully loaded
// Sets up event listeners and loads initial data

document.addEventListener('DOMContentLoaded', function() {
    // Load and display projects from the JSON file
    loadProjects();

    // Attach event listeners to the contact form
    setupContactForm();

    // Add smooth scrolling behavior for navigation links
    setupSmoothScroll();
});

// ===================================
// Projects Data (Embedded)
// ===================================
// Projects array containing all portfolio projects

const projectsData = [
    {
        "id": 1,
        "title": "E-Commerce Platform",
        "description": "A full-featured e-commerce platform built with React and Node.js, featuring product catalog, shopping cart, and secure checkout process.",
        "image": "ecommerce.jpg",
        "link": "https://github.com/example/ecommerce"
    },
    {
        "id": 2,
        "title": "Task Management Application",
        "description": "A collaborative task management tool with real-time updates, drag-and-drop interface, and team collaboration features.",
        "image": "taskapp.jpg",
        "link": "https://github.com/example/taskapp"
    },
    {
        "id": 3,
        "title": "Weather Dashboard",
        "description": "A responsive weather dashboard that fetches real-time weather data from an external API and displays forecasts with interactive charts.",
        "image": "weather.jpg",
        "link": "https://github.com/example/weather-dashboard"
    },
    {
        "id": 4,
        "title": "Social Media Analytics",
        "description": "An analytics dashboard for tracking social media metrics, engagement rates, and audience demographics across multiple platforms.",
        "image": "analytics.jpg",
        "link": "https://github.com/example/social-analytics"
    },
    {
        "id": 5,
        "title": "Personal Blog Platform",
        "description": "A minimalist blogging platform with markdown support, responsive design, and SEO optimization for content creators.",
        "image": "blog.jpg",
        "link": "https://github.com/example/blog-platform"
    },
    {
        "id": 6,
        "title": "Online Learning Portal",
        "description": "An interactive learning management system with course creation, video hosting, assignments, and student progress tracking.",
        "image": "learning.jpg",
        "link": "https://github.com/example/learning-portal"
    }
];

// ===================================
// Load Projects
// ===================================
// Renders project cards to the gallery from embedded data

function loadProjects() {
    // Render projects from the embedded data array
    renderProjects(projectsData);
}

// ===================================
// Render Projects to Gallery
// ===================================
// Takes an array of project objects and creates HTML cards for each project
// Inserts the cards into the projects grid container

function renderProjects(projects) {
    // Get the projects grid container element
    const projectsGrid = document.getElementById('projectsGrid');

    // Clear any existing content in the grid
    projectsGrid.innerHTML = '';

    // Loop through each project in the array
    projects.forEach(project => {
        // Create a new project card element for each project
        const projectCard = createProjectCard(project);
        // Append the card to the projects grid
        projectsGrid.appendChild(projectCard);
    });
}

// ===================================
// Create Individual Project Card
// ===================================
// Constructs an HTML element for a single project with title, description, and link
// Returns a DOM element ready to be inserted into the gallery

function createProjectCard(project) {
    // Create a main div container for the project card with the class 'project-card'
    const card = document.createElement('div');
    card.className = 'project-card';

    // Create an image container div with placeholder styling
    const imageContainer = document.createElement('div');
    imageContainer.className = 'project-image';
    imageContainer.textContent = 'Project Image'; // Placeholder text

    // Create a content container div for text information
    const contentContainer = document.createElement('div');
    contentContainer.className = 'project-content';

    // Create and add the project title as an h3 element
    const title = document.createElement('h3');
    title.className = 'project-title';
    title.textContent = project.title;

    // Create and add the project description as a p element
    const description = document.createElement('p');
    description.className = 'project-description';
    description.textContent = project.description;

    // Create a link to the project repository or live site
    const link = document.createElement('a');
    link.className = 'project-link';
    link.href = project.link; // Set the href to the project link URL
    link.textContent = 'View Project'; // Display text for the link
    link.target = '_blank'; // Open link in a new tab

    // Append title, description, and link to the content container
    contentContainer.appendChild(title);
    contentContainer.appendChild(description);
    contentContainer.appendChild(link);

    // Append image and content containers to the main card element
    card.appendChild(imageContainer);
    card.appendChild(contentContainer);

    // Return the completed project card element
    return card;
}

// ===================================
// Set Up Contact Form Handler
// ===================================
// Attaches submit event listener to the contact form
// Validates all fields before allowing submission

function setupContactForm() {
    // Get the contact form element by ID
    const contactForm = document.getElementById('contactForm');

    // Attach a submit event handler to the form
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            // Prevent the default form submission behavior
            event.preventDefault();

            // Validate the form and proceed only if valid
            if (validateContactForm()) {
                // All validations passed, handle the form submission
                handleFormSubmit();
            }
        });

        // Add real-time validation on field blur (when user leaves a field)
        const inputFields = contactForm.querySelectorAll('input, textarea');
        inputFields.forEach(field => {
            field.addEventListener('blur', function() {
                // Validate individual field based on its name
                validateField(this.name);
            });
        });
    }
}

// ===================================
// Validate Contact Form
// ===================================
// Checks all form fields for valid input
// Displays error messages for invalid fields
// Returns true if all fields are valid, false otherwise

function validateContactForm() {
    // Initialize validation flag as true (assume form is valid)
    let isValid = true;

    // Get form field values and trim whitespace
    const name = trimInput(document.getElementById('name').value);
    const email = trimInput(document.getElementById('email').value);
    const message = trimInput(document.getElementById('message').value);

    // Validate name field
    if (!validateName(name)) {
        // Show error message for invalid name
        showError('name', 'Name must be at least 2 characters long');
        isValid = false;
    } else {
        // Clear any existing error for name field
        clearError('name');
    }

    // Validate email field
    if (!validateEmail(email)) {
        // Show error message for invalid email
        showError('email', 'Please enter a valid email address');
        isValid = false;
    } else {
        // Clear any existing error for email field
        clearError('email');
    }

    // Validate message field
    if (!validateMessage(message)) {
        // Show error message for message that's too short
        showError('message', 'Message must be at least 10 characters long');
        isValid = false;
    } else {
        // Clear any existing error for message field
        clearError('message');
    }

    // Return the overall validation result
    return isValid;
}

// ===================================
// Validate Individual Field
// ===================================
// Validates a single form field based on its name attribute
// Used for real-time validation as user types or leaves fields

function validateField(fieldName) {
    // Get the input element by field name
    const field = document.getElementById(fieldName);

    // Get the field value and trim whitespace
    const value = trimInput(field.value);

    // Switch statement to handle different field types
    switch (fieldName) {
        case 'name':
            // Validate name using the name validation function
            if (!validateName(value)) {
                showError('name', 'Name must be at least 2 characters long');
            } else {
                clearError('name');
            }
            break;

        case 'email':
            // Validate email using the email validation function
            if (!validateEmail(value)) {
                showError('email', 'Please enter a valid email address');
            } else {
                clearError('email');
            }
            break;

        case 'message':
            // Validate message using the message validation function
            if (!validateMessage(value)) {
                showError('message', 'Message must be at least 10 characters long');
            } else {
                clearError('message');
            }
            break;
    }
}

// ===================================
// Handle Form Submission
// ===================================
// Processes the form submission after validation
// Shows success message and resets the form

function handleFormSubmit() {
    // Get the contact form element
    const contactForm = document.getElementById('contactForm');
    // Get the success message container
    const successMessage = document.getElementById('successMessage');

    // Display the success message to the user
    successMessage.textContent = 'Thank you! Your message has been sent successfully.';
    // Add the 'show' class to display the message with styling
    successMessage.classList.add('show');

    // Reset all form fields to empty state
    contactForm.reset();

    // Clear any error messages that might be displayed
    clearError('name');
    clearError('email');
    clearError('message');

    // Hide the success message after 5 seconds (5000 milliseconds)
    setTimeout(function() {
        // Remove the 'show' class to hide the message
        successMessage.classList.remove('show');
    }, 5000);
}

// ===================================
// Set Up Smooth Scrolling for Navigation
// ===================================
// Enables smooth scrolling when clicking on navigation links
// Uses the Intersection Observer API for scroll effects

function setupSmoothScroll() {
    // Get all navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');

    // Attach click event handler to each navigation link
    navLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            // Prevent default anchor link behavior
            event.preventDefault();

            // Get the target section ID from the href attribute
            const targetId = this.getAttribute('href');
            // Find the target section element by ID
            const targetSection = document.querySelector(targetId);

            // Check if the target section exists
            if (targetSection) {
                // Scroll smoothly to the target section
                targetSection.scrollIntoView({
                    behavior: 'smooth', // Enable smooth scrolling animation
                    block: 'start' // Align target to the top of viewport
                });
            }
        });
    });
}
