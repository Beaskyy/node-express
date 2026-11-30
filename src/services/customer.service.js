import pool from "../config/db.js";

// const createCustomer = async (full_name, phone) => {
//   const result = await pool.query(
//     `
//     INSERT INTO customers (full_name, phone)
//     VALUES ($1, $2)
//     RETURNING *`,
//     [full_name, phone],
//   );

//   return result.rows[0]
// };

const createCustomer = async (full_name, phone) => {
  const result = await pool.query(
    `
    INERT INTO customers (full_name, phone)
    VALUES ($1, $2)
    RETURNING * `,
    [full_name, phone],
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
    RETURNING * `,
    [customerId],
  );

  return result.rows[0] || null;
};

const updateCustomer = async (customerId, phone) => {
  const result = pool.query(
    `
    UPDATE customers
    SET phone = $1
    WHERE id = $2
    RETURNING *`,
    [phone, customerId],
  );

  return (await result).rows[0] || null;
};

export { createCustomer, getCustomers, getCustomerById, updateCustomer };
