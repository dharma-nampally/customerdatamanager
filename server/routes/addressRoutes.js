const express = require('express');
const router = express.Router();
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '..', 'database.db');
const db = new sqlite3.Database(dbPath);

// Validation helper
const validateAddress = (address) => {
    const errors = [];
    
    if (!address.address_details || address.address_details.trim() === '') {
        errors.push('Address details are required');
    }
    
    if (!address.city || address.city.trim() === '') {
        errors.push('City is required');
    }
    
    if (!address.state || address.state.trim() === '') {
        errors.push('State is required');
    }
    
    if (!address.pin_code || address.pin_code.trim() === '') {
        errors.push('Pin code is required');
    } else if (!/^\d{6}$/.test(address.pin_code.replace(/\D/g, ''))) {
        errors.push('Pin code must be 6 digits');
    }
    
    return errors;
};

// POST /api/customers/:id/addresses - Add new address for a customer
router.post('/customers/:id/addresses', (req, res) => {
    const customerId = req.params.id;
    const { address_details, city, state, pin_code } = req.body;

    // Validate input
    const errors = validateAddress({ address_details, city, state, pin_code });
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

        // Insert new address
        const query = `
            INSERT INTO addresses (customer_id, address_details, city, state, pin_code, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
        `;

        db.run(query, [
            customerId,
            address_details.trim(),
            city.trim(),
            state.trim(),
            pin_code.trim()
        ], function(err) {
            if (err) {
                console.error('Error creating address:', err);
                return res.status(500).json({ error: 'Database error' });
            }

            res.status(201).json({
                id: this.lastID,
                customer_id: customerId,
                address_details: address_details.trim(),
                city: city.trim(),
                state: state.trim(),
                pin_code: pin_code.trim(),
                message: 'Address created successfully'
            });
        });
    });
});

// GET /api/customers/:id/addresses - List all addresses of a customer
router.get('/customers/:id/addresses', (req, res) => {
    const customerId = req.params.id;
    const {
        city,
        state,
        pin_code,
        page = 1,
        limit = 10,
        sortBy = 'created_at',
        sortOrder = 'DESC'
    } = req.query;

    // Check if customer exists
    db.get('SELECT id FROM customers WHERE id = ?', [customerId], (err, customer) => {
        if (err) {
            console.error('Error checking customer:', err);
            return res.status(500).json({ error: 'Database error' });
        }

        if (!customer) {
            return res.status(404).json({ error: 'Customer not found' });
        }

        let query = 'SELECT * FROM addresses WHERE customer_id = ?';
        const params = [customerId];
        const conditions = [];

        // Apply filters
        if (city) {
            conditions.push('city = ?');
            params.push(city);
        }
        
        if (state) {
            conditions.push('state = ?');
            params.push(state);
        }
        
        if (pin_code) {
            conditions.push('pin_code = ?');
            params.push(pin_code);
        }

        if (conditions.length > 0) {
            query += ' AND ' + conditions.join(' AND ');
        }

        // Sorting
        const allowedSortFields = ['address_details', 'city', 'state', 'pin_code', 'created_at', 'updated_at'];
        const sortField = allowedSortFields.includes(sortBy) ? sortBy : 'created_at';
        const order = sortOrder.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';
        query += ` ORDER BY ${sortField} ${order}`;

        // Get total count for pagination
        let countQuery = 'SELECT COUNT(*) as total FROM addresses WHERE customer_id = ?';
        const countParams = [customerId];
        
        if (conditions.length > 0) {
            countQuery += ' AND ' + conditions.join(' AND ');
            countParams.push(...params.slice(1));
        }

        db.get(countQuery, countParams, (err, countResult) => {
            if (err) {
                console.error('Error getting address count:', err);
                return res.status(500).json({ error: 'Database error' });
            }

            const total = countResult.total;
            const offset = (page - 1) * limit;
            
            query += ` LIMIT ? OFFSET ?`;
            params.push(parseInt(limit), offset);

            db.all(query, params, (err, addresses) => {
                if (err) {
                    console.error('Error fetching addresses:', err);
                    return res.status(500).json({ error: 'Database error' });
                }

                res.json({
                    addresses,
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
});

// PUT /api/addresses/:addressId - Update address details
router.put('/:addressId', (req, res) => {
    const addressId = req.params.addressId;
    const { address_details, city, state, pin_code } = req.body;

    // Validate input
    const errors = validateAddress({ address_details, city, state, pin_code });
    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }

    // Check if address exists
    db.get('SELECT * FROM addresses WHERE id = ?', [addressId], (err, address) => {
        if (err) {
            console.error('Error checking address:', err);
            return res.status(500).json({ error: 'Database error' });
        }

        if (!address) {
            return res.status(404).json({ error: 'Address not found' });
        }

        // Update address
        const query = `
            UPDATE addresses 
            SET address_details = ?, city = ?, state = ?, pin_code = ?, updated_at = CURRENT_TIMESTAMP
            WHERE id = ?
        `;

        db.run(query, [
            address_details.trim(),
            city.trim(),
            state.trim(),
            pin_code.trim(),
            addressId
        ], function(err) {
            if (err) {
                console.error('Error updating address:', err);
                return res.status(500).json({ error: 'Database error' });
            }

            res.json({
                id: addressId,
                customer_id: address.customer_id,
                address_details: address_details.trim(),
                city: city.trim(),
                state: state.trim(),
                pin_code: pin_code.trim(),
                message: 'Address updated successfully'
            });
        });
    });
});

// DELETE /api/addresses/:addressId - Delete specific address
router.delete('/:addressId', (req, res) => {
    const addressId = req.params.addressId;

    // Check if address exists
    db.get('SELECT * FROM addresses WHERE id = ?', [addressId], (err, address) => {
        if (err) {
            console.error('Error checking address:', err);
            return res.status(500).json({ error: 'Database error' });
        }

        if (!address) {
            return res.status(404).json({ error: 'Address not found' });
        }

        // Delete address
        db.run('DELETE FROM addresses WHERE id = ?', [addressId], function(err) {
            if (err) {
                console.error('Error deleting address:', err);
                return res.status(500).json({ error: 'Database error' });
            }

            res.json({ 
                message: 'Address deleted successfully',
                deletedAddress: address
            });
        });
    });
});

// GET /api/addresses/:addressId - Get single address details
router.get('/:addressId', (req, res) => {
    const addressId = req.params.addressId;

    db.get('SELECT * FROM addresses WHERE id = ?', [addressId], (err, address) => {
        if (err) {
            console.error('Error fetching address:', err);
            return res.status(500).json({ error: 'Database error' });
        }

        if (!address) {
            return res.status(404).json({ error: 'Address not found' });
        }

        res.json(address);
    });
});

module.exports = router;

