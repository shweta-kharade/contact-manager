// backend/src/middleware/validation.js
export const validateContact = (req, res, next) => {
    try {
        // Check if body exists
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                message: 'Request body is required',
                received: req.body
            });
        }

        const { name, email, phone } = req.body;
        const errors = [];

        // Validate name
        if (!name || name.trim().length < 2) {
            errors.push('Name must be at least 2 characters');
        }

        // Validate email
        if (!email) {
            errors.push('Email is required');
        } else if (!/^\S+@\S+\.\S+$/.test(email)) {
            errors.push('Invalid email format');
        }

        // Validate phone
        if (!phone) {
            errors.push('Phone number is required');
        } else if (!/^\d{10}$/.test(phone.replace(/\D/g, ''))) {
            errors.push('Phone must be 10 digits');
        }

        if (errors.length > 0) {
            return res.status(400).json({
                message: 'Validation failed',
                errors: errors
            });
        }

        // Sanitize input
        req.body.name = name.trim();
        req.body.email = email.trim().toLowerCase();
        req.body.phone = phone.trim();
        
        next();
    } catch (error) {
        console.error('Validation error:', error);
        res.status(400).json({
            message: 'Invalid request data',
            error: error.message
        });
    }
};