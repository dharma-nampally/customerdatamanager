-- Database schema for Customer & Address Management Application

-- Customers table
CREATE TABLE IF NOT EXISTS customers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    phone_number TEXT NOT NULL UNIQUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Addresses table
CREATE TABLE IF NOT EXISTS addresses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_id INTEGER NOT NULL,
    address_details TEXT NOT NULL,
    city TEXT NOT NULL,
    state TEXT NOT NULL,
    pin_code TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_customers_phone ON customers(phone_number);
CREATE INDEX IF NOT EXISTS idx_addresses_customer_id ON addresses(customer_id);
CREATE INDEX IF NOT EXISTS idx_addresses_city ON addresses(city);
CREATE INDEX IF NOT EXISTS idx_addresses_state ON addresses(state);
CREATE INDEX IF NOT EXISTS idx_addresses_pin_code ON addresses(pin_code);

-- Insert sample data for testing
INSERT OR IGNORE INTO customers (first_name, last_name, phone_number) VALUES
('John', 'Doe', '1234567890'),
('Jane', 'Smith', '0987654321'),
('Bob', 'Johnson', '1122334455');

INSERT OR IGNORE INTO addresses (customer_id, address_details, city, state, pin_code) VALUES
(1, '123 Main Street, Apt 4B', 'New York', 'NY', '10001'),
(1, '456 Oak Avenue', 'Brooklyn', 'NY', '11201'),
(2, '789 Pine Road', 'Los Angeles', 'CA', '90210'),
(3, '321 Elm Street', 'Chicago', 'IL', '60601');

