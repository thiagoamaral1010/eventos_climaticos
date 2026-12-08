const db = require('../config/db');

class EventoModel {
    static async findAll() {
        const [rows] = await db.query('SELECT * FROM evento');
        return rows;
    }
    static async findById(id) {
        const [rows] = await db.query('SELECT * FROM evento WHERE id = ?', [id]);
        return rows[0];
    }
    static async create(data) {
        const { usuarioId, cidade, tipoEvento, temperaturaMaxima, data, nivelImpacto } = data;
        const [result] = await db.query('INSERT INTO evento (usuarioId, cidade, tipoEvento, temperaturaMaxima, data, nivelImpacto) VALUES (?, ?, ?, ?, ?, ?)', [usuarioId, cidade, tipoEvento, temperaturaMaxima, data, nivelImpacto]);
        return { id: result.insertId, ...data };
    }
    static async update(id, data) {
        const { usuarioId, cidade, tipoEvento, temperaturaMaxima, data, nivelImpacto } = data;
        await db.query('UPDATE evento SET usuarioId = ?, cidade = ?, tipoEvento = ?, temperaturaMaxima = ?, data = ?, nivelImpacto = ? WHERE id = ?', [usuarioId, cidade, tipoEvento, temperaturaMaxima, data, nivelImpacto, id]);
        return { id: id, ...data };
    }
    static async delete(id) {
        await db.query('DELETE FROM evento WHERE id = ?', [id]);
    }
}

module.exports = EventoModel;
