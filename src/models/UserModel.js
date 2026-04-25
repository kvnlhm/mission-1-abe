import pool from '../config/database.js';

export async function createUser(user) {
    const [result] = await pool.query(`
    INSERT INTO users (full_name, username, email, password, verification_token, is_verified, role)
    VALUES (?, ?, ?, ?, ?, ?, ?)
    `, [user.fullname, user.username, user.email, user.password, user.verificationToken, user.isVerified || false, user.role || 'student']);
    const id = result.insertId;
    return getUserById(id);
}

export async function getUserById(id) {
    const [rows] = await pool.query(`
    SELECT user_id as id, full_name as fullname, username, email, verification_token, is_verified, created_at, role
    FROM users 
    WHERE user_id = ?
    `, [id]);
    return rows[0];
}

export async function getUserByEmail(email) {
    const [rows] = await pool.query(`
    SELECT user_id as id, full_name as fullname, username, email, password, verification_token, is_verified, created_at, role
    FROM users 
    WHERE email = ?
    `, [email]);
    return rows[0];
}

export async function getUserByUsername(username) {
    const [rows] = await pool.query(`
    SELECT user_id as id, full_name as fullname, username, email, password, verification_token, is_verified, created_at, role
    FROM users 
    WHERE username = ?
    `, [username]);
    return rows[0];
}

export async function getUserByVerificationToken(token) {
    const [rows] = await pool.query(`
    SELECT user_id as id, full_name as fullname, username, email, verification_token, is_verified, created_at, role
    FROM users 
    WHERE verification_token = ?
    `, [token]);
    return rows[0];
}

export async function verifyUserEmail(token) {
    const [result] = await pool.query(`
    UPDATE users 
    SET is_verified = TRUE, verification_token = NULL
    WHERE verification_token = ?
    `, [token]);
    return result.affectedRows > 0;
}
