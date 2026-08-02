// backend/src/controllers/contactController.js
import Contact from '../models/contact.model.js';

// Get all contacts with search
export const getAllContacts = async (req, res) => {
    try {
        const { search } = req.query;
        let query = {};

        // If search parameter exists, create search query
        if (search && search.trim() !== '') {
            const searchTerm = search.trim();
            query = {
                $or: [
                    { name: { $regex: searchTerm, $options: 'i' } },
                    { email: { $regex: searchTerm, $options: 'i' } },
                    { phone: { $regex: searchTerm, $options: 'i' } },
                    { company: { $regex: searchTerm, $options: 'i' } },
                    { address: { $regex: searchTerm, $options: 'i' } }
                ]
            };
        }

        const contacts = await Contact.find(query).sort({ createdAt: -1 });
        res.json(contacts);
    } catch (error) {
        console.error('Error fetching contacts:', error);
        res.status(500).json({ 
            message: 'Error fetching contacts', 
            error: error.message 
        });
    }
};

// Get single contact
export const getContact = async (req, res) => {
    try {
        const contact = await Contact.findById(req.params.id);
        if (!contact) {
            return res.status(404).json({ message: 'Contact not found' });
        }
        res.json(contact);
    } catch (error) {
        console.error('Error fetching contact:', error);
        res.status(500).json({ 
            message: 'Error fetching contact', 
            error: error.message 
        });
    }
};

// Create contact
export const createContact = async (req, res) => {
    try {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                message: 'Request body is empty',
                received: req.body
            });
        }

        const { name, email, phone } = req.body;
        const errors = [];

        if (!name || name.trim() === '') {
            errors.push('Name is required');
        }
        if (!email || email.trim() === '') {
            errors.push('Email is required');
        }
        if (!phone || phone.trim() === '') {
            errors.push('Phone is required');
        }

        if (errors.length > 0) {
            return res.status(400).json({
                message: 'Validation failed',
                errors: errors
            });
        }

        const contact = new Contact(req.body);
        await contact.save();
        res.status(201).json(contact);
    } catch (error) {
        console.error('Error creating contact:', error);
        
        if (error.code === 11000) {
            return res.status(400).json({ 
                message: 'Email already exists' 
            });
        }
        
        if (error.name === 'ValidationError') {
            const errors = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({
                message: 'Validation failed',
                errors: errors
            });
        }
        
        res.status(400).json({ 
            message: 'Error creating contact', 
            error: error.message 
        });
    }
};

// Update contact
export const updateContact = async (req, res) => {
    try {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                message: 'Request body is empty',
                received: req.body
            });
        }

        const contact = await Contact.findById(req.params.id);
        if (!contact) {
            return res.status(404).json({ message: 'Contact not found' });
        }

        if (req.body.email && req.body.email !== contact.email) {
            const existingContact = await Contact.findOne({ email: req.body.email });
            if (existingContact) {
                return res.status(400).json({ 
                    message: 'Email already exists' 
                });
            }
        }

        const updatedContact = await Contact.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        res.json(updatedContact);
    } catch (error) {
        console.error('Error updating contact:', error);
        res.status(400).json({ 
            message: 'Error updating contact', 
            error: error.message 
        });
    }
};

// Delete contact
export const deleteContact = async (req, res) => {
    try {
        const contact = await Contact.findById(req.params.id);
        if (!contact) {
            return res.status(404).json({ message: 'Contact not found' });
        }
        await contact.deleteOne();
        res.json({ message: 'Contact deleted successfully' });
    } catch (error) {
        console.error('Error deleting contact:', error);
        res.status(500).json({ 
            message: 'Error deleting contact', 
            error: error.message 
        });
    }
};