import pool from '../config/database.js';

export async function getKelas() {
    const [rows] = await pool.query('SELECT * FROM produk_kelas');
    return rows;
}

export async function getKelasById(id) {
    const [rows] = await pool.query(`
    SELECT * 
    FROM produk_kelas 
    WHERE class_id = ?
    `, [id]);
    return rows;
}

export async function createKelas(kelas) {
    const [result] = await pool.query(`
    INSERT INTO produk_kelas (class_name, description, price, tutor_id, category_id, difficulty_level, duration_hours, thumbnail_url, is_active)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [kelas.class_name, kelas.description, kelas.price, kelas.tutor_id, kelas.category_id, kelas.difficulty_level, kelas.duration_hours, kelas.thumbnail_url, kelas.is_active]);
    const id = result.insertId;
    return getKelasById(id);
}

export async function updateKelas(id, kelas) {
    await pool.query(`
    UPDATE produk_kelas 
    SET class_name = ?, description = ?, price = ?, tutor_id = ?, category_id = ?, difficulty_level = ?, duration_hours = ?, thumbnail_url = ?, is_active = ?
    WHERE class_id = ?
    `, [kelas.class_name, kelas.description, kelas.price, kelas.tutor_id, kelas.category_id, kelas.difficulty_level, kelas.duration_hours, kelas.thumbnail_url, kelas.is_active, id]);
    return getKelasById(id);
}

export async function deleteKelas(id) {
    const [result] = await pool.query(`
    DELETE FROM produk_kelas 
    WHERE class_id = ?
    `, [id]);
    return result.affectedRows > 0;
}
