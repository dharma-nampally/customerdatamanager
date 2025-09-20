const express = require('express');
const router = express.Router();
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '..', 'database.db');
const db = new sqlite3.Database(dbPath);

// Validation helper
const validateCustomer = (customer) => {
    const errors = [];
    
    if (!customer.first_name || customer.first_name.trim() === '') {
        errors.push('First name is required');
    }
    
    if (!customer.last_name || customer.last_name.trim() === '') {
        errors.push('Last name is required');
    }
    
    if (!customer.phone_number || customer.phone_number.trim() === '') {
        errors.push('Phone number is required');
    } else if (!/^\d{10}$/.test(customer.phone_number.replace(/\D/g, ''))) {
        errors.push('Phone number must be 10 digits');
    }
    
    return errors;
};

// GET /api/customers - List customers with search, filters, pagination, and sorting
router.get('/', (req, res) => {
    const {
        search,
        city,
        state,
        pin_code,
        page = 1,
        limit = 10,
        sortBy = 'created_at',
        sortOrder = 'DESC'
    } = req.query;

    let query = `
        SELECT DISTINCT c.*, 
               COUNT(a.id) as address_count,
               CASE WHEN COUNT(a.id) = 1 THEN 1 ELSE 0 END as has_single_address
        FROM customers c
        LEFT JOIN addresses a ON c.id = a.customer_id
    `;
    
    const conditions = [];
    const params = [];

    // Search functionality
    if (search) {
        conditions.push(`(
            c.first_name LIKE ? OR 
            c.last_name LIKE ? OR 
            c.phone_number LIKE ? OR
            a.address_details LIKE ? OR
            a.city LIKE ? OR
            a.state LIKE ? OR
            a.pin_code LIKE ?
        )`);
        const searchTerm = `%${search}%`;
        params.push(searchTerm, searchTerm, searchTerm, searchTerm, searchTerm, searchTerm, searchTerm);
    }

    // Filter by address fields
    if (city) {
        conditions.push('a.city = ?');
        params.push(city);
    }
    
    if (state) {
        conditions.push('a.state = ?');
        params.push(state);
    }
    
    if (pin_code) {
        conditions.push('a.pin_code = ?');
        params.push(pin_code);
    }

    if (conditions.length > 0) {
        query += ' WHERE ' + conditions.join(' AND ');
    }

    query += ' GROUP BY c.id';

    // Sorting
    const allowedSortFields = ['first_name', 'last_name', 'phone_number', 'created_at', 'updated_at'];
    const sortField = allowedSortFields.includes(sortBy) ? sortBy : 'created_at';
    const order = sortOrder.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';
    query += ` ORDER BY c.${sortField} ${order}`;

    // Get total count for pagination
    let countQuery = `
        SELECT COUNT(DISTINCT c.id) as total
        FROM customers c
        LEFT JOIN addresses a ON c.id = a.customer_id
    `;
    
    if (conditions.length > 0) {
        countQuery += ' WHERE ' + conditions.join(' AND ');
    }

    db.get(countQuery, params, (err, countResult) => {
        if (err) {
            console.error('Error getting customer count:', err);
            return res.status(500).json({ error: 'Database error' });
        }

        const total = countResult.total;
        const offset = (page - 1) * limit;
        
        query += ` LIMIT ? OFFSET ?`;
        params.push(parseInt(limit), offset);

        db.all(query, params, (err, customers) => {
            if (err) {
                console.error('Error fetching customers:', err);
                return res.status(500).json({ error: 'Database error' });
            }

            res.json({
                customers,
                pagination: {
                    page: parseInt(page),
                    limit: parseInt(limit),
                    total,
                    pages: Math.ceil(total / limit)
                }
            });
        });
    });
});

// GET /api/customers/:id - Get single customer with addresses
router.get('/:id', (req, res) => {
    const customerId = req.params.id;

    // Get customer details
    db.get('SELECT * FROM customers WHERE id = ?', [customerId], (err, customer) => {
        if (err) {
            console.error('Error fetching customer:', err);
            return res.status(500).json({ error: 'Database error' });
        }

        if (!customer) {
            return res.status(404).json({ error: 'Customer not found' });
        }

        // Get customer addresses
        db.all('SELECT * FROM addresses WHERE customer_id = ? ORDER BY created_at DESC', [customerId], (err, addresses) => {
            if (err) {
                console.error('Error fetching addresses:', err);
                return res.status(500).json({ error: 'Database error' });
            }

            res.json({
                ...customer,
                addresses,
                address_count: addresses.length,
                has_single_address: addresses.length === 1
            });
        });
    });
});

// POST /api/customers - Create new customer
router.post('/', (req, res) => {
    const { first_name, last_name, phone_number } = req.body;

    // Validate input
    const errors = validateCustomer({ first_name, last_name, phone_number });
    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }

    // Check if phone number already exists
    db.get('SELECT id FROM customers WHERE phone_number = ?', [phone_number], (err, existingCustomer) => {
        if (err) {
            console.error('Error checking phone number:', err);
            return res.status(500).json({ error: 'Database error' });
        }

        if (existingCustomer) {
            return res.status(400).json({ error: 'Phone number already exists' });
        }

        // Insert new customer
        const query = `
            INSERT INTO customers (first_name, last_name, phone_number, created_at, updated_at)
            VALUES (?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
        `;

        db.run(query, [first_name.trim(), last_name.trim(), phone_number.trim()], function(err) {
            if (err) {
                console.error('Error creating customer:', err);
                return res.status(500).json({ error: 'Database error' });
            }

            res.status(201).json({
                id: this.lastID,
                first_name: first_name.trim(),
                last_name: last_name.trim(),
                phone_number: phone_number.trim(),
                message: 'Customer created successfully'
            });
        });
    });
});

// PUT /api/customers/:id - Update customer
router.put('/:id', (req, res) => {
    const customerId = req.params.id;
    const { first_name, last_name, phone_number } = req.body;

    // Validate input
    const errors = validateCustomer({ first_name, last_name, phone_number });
    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }

    // Check if customer exists
    db.get('SELECT id FROM customers WHERE id = ?', [customerId], (err, customer) => {
        if (err) {
            console.error('Error checking customer:', err);
            return res.status(500).json({ error: 'Database error' });
        }

        if (!customer) {
            return res.status(404).json({ error: 'Customer not found' });
        }

        // Check if phone number is taken by another customer
        db.get('SELECT id FROM customers WHERE phone_number = ? AND id != ?', [phone_number, customerId], (err, existingCustomer) => {
            if (err) {
                console.error('Error checking phone number:', err);
                return res.status(500).json({ error: 'Database error' });
            }

            if (existingCustomer) {
                return res.status(400).json({ error: 'Phone number already exists' });
            }

            // Update customer
            const query = `
                UPDATE customers 
                SET first_name = ?, last_name = ?, phone_number = ?, updated_at = CURRENT_TIMESTAMP
                WHERE id = ?
            `;

            db.run(query, [first_name.trim(), last_name.trim(), phone_number.trim(), customerId], function(err) {
                if (err) {
                    console.error('Error updating customer:', err);
                    return res.status(500).json({ error: 'Database error' });
                }

                if (this.changes === 0) {
                    return res.status(404).json({ error: 'Customer not found' });
                }

                res.json({
                    id: customerId,
                    first_name: first_name.trim(),
                    last_name: last_name.trim(),
                    phone_number: phone_number.trim(),
                    message: 'Customer updated successfully'
                });
            });
        });
    });
});

// DELETE /api/customers/:id - Delete customer
router.delete('/:id', (req, res) => {
    const customerId = req.params.id;

    // Check if customer exists
    db.get('SELECT id FROM customers WHERE id = ?', [customerId], (err, customer) => {
        if (err) {
            console.error('Error checking customer:', err);
            return res.status(500).json({ error: 'Database error' });
        }

        if (!customer) {
            return res.status(404).json({ error: 'Customer not found' });
        }

        // Delete customer (addresses will be deleted automatically due to CASCADE)
        db.run('DELETE FROM customers WHERE id = ?', [customerId], function(err) {
            if (err) {
                console.error('Error deleting customer:', err);
                return res.status(500).json({ error: 'Database error' });
            }

            res.json({ 
                message: 'Customer and associated addresses deleted successfully',
                deletedAddresses: this.changes
            });
        });
    });
});

module.exports = router;

