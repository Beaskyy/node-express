import pool from "../config/db.js";

const createCustomer = async (fullName, phone) => {
  const result = await pool.query(
    `
    INSERT INTO customers (full_name, phone)
    VALUES ($1, $2)
    RETURNING *`,
    [fullName, phone],
  );

  return result.rows[0];
};

const getCustomers = async () => {
  const result = await pool.query(`
    SELECT * FROM customers ORDER BY created_at DESC`);

  return result.rows;
};

const getCustomerById = async (customerId) => {
  const result = await pool.query(
    `
    SELECT * FROM customers
    WHERE id = $1
    `,
    [customerId],
  );

  return result.rows[0] || null;
};

const updateCustomer = async (customerId, phone) => {
  const result = await pool.query(
    `
    UPDATE customers
    SET phone = $1
    WHERE id = $2
    RETURNING *`,
    [phone, customerId],
  );

  return result.rows[0] || null;
};

export { createCustomer, getCustomers, getCustomerById, updateCustomer };
