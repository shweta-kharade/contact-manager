// backend/src/routes/contacts.js
import express from 'express';
import {
    getAllContacts,
    getContact,
    createContact,
    updateContact,
    deleteContact
} from '../controllers/contact.controller.js';
import { validateContact } from '../middleware/validation.js';

const router = express.Router();

// GET all contacts
router.get('/', getAllContacts);

// GET single contact
router.get('/:id', getContact);

// POST create contact with validation
router.post('/', validateContact, createContact);

// PUT update contact with validation
router.put('/:id', validateContact, updateContact);

// DELETE contact
router.delete('/:id', deleteContact);

export default router;