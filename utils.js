// ===================================
// Email Validation Utility Function
// ===================================
// Validates if a given string is a valid email format using a regex pattern
// Returns true if valid, false otherwise

function validateEmail(email) {
    // Regex pattern for comprehensive email validation
    // Matches: localpart@domain.extension
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ===================================
// Name Validation Utility Function
// ===================================
// Validates if a name field contains valid characters and appropriate length
// Ensures the name is not empty and contains at least 2 characters
// Returns true if valid, false otherwise

function validateName(name) {
    // Check if name is not empty and has at least 2 characters
    if (name.trim().length < 2) {
        return false;
    }

    // Optional: Add regex to allow only letters, spaces, and hyphens
    const nameRegex = /^[a-zA-Z\s'-]+$/;
    return nameRegex.test(name.trim());
}

// ===================================
// Message Validation Utility Function
// ===================================
// Validates if a message field contains enough content for meaningful communication
// Ensures the message has at least 10 characters to prevent spam
// Returns true if valid, false otherwise

function validateMessage(message) {
    // Check if message is not empty and has at least 10 characters
    return message.trim().length >= 10;
}

// ===================================
// Phone Number Formatter Utility Function
// ===================================
// Formats a phone number string into a standard display format
// Converts input like "1234567890" to "(123) 456-7890"
// Returns the formatted phone number string

function formatPhoneNumber(phoneNumber) {
    // Remove all non-digit characters from the input
    const cleaned = phoneNumber.replace(/\D/g, '');

    // Check if the cleaned number has exactly 10 digits
    if (cleaned.length !== 10) {
        return phoneNumber; // Return original if not valid length
    }

    // Format as (XXX) XXX-XXXX using string manipulation
    return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
}

// ===================================
// Trim Whitespace Utility Function
// ===================================
// Removes leading and trailing whitespace from a string
// Useful for cleaning form input before validation
// Returns the trimmed string

function trimInput(input) {
    return input.trim();
}

// ===================================
// Display Error Message Function
// ===================================
// Shows an error message below a form field and adds error styling
// Parameters: fieldId (HTML element id), errorMessage (text to display)
// Returns void

function showError(fieldId, errorMessage) {
    // Get the input/textarea element by ID
    const field = document.getElementById(fieldId);
    // Get the error message container (usually a span below the field)
    const errorElement = document.getElementById(fieldId + 'Error');

    if (field && errorElement) {
        // Add error class to input for red border styling
        field.classList.add('error');
        // Set the error message text content
        errorElement.textContent = errorMessage;
    }
}

// ===================================
// Clear Error Message Function
// ===================================
// Removes error styling and clears the error message for a field
// Parameters: fieldId (HTML element id)
// Returns void

function clearError(fieldId) {
    // Get the input/textarea element by ID
    const field = document.getElementById(fieldId);
    // Get the error message container
    const errorElement = document.getElementById(fieldId + 'Error');

    if (field && errorElement) {
        // Remove error class to restore normal styling
        field.classList.remove('error');
        // Clear the error message text
        errorElement.textContent = '';
    }
}
