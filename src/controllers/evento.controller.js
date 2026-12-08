const EventoModel = require('../models/evento.model');

class EventoController {
    static async getAll(req, res) {
        try { res.json(await EventoModel.findAll()); }
        catch (err) { res.status(500).json({ error: err.message }); }
    }
    static async getById(req, res) {
        try {
            const item = await EventoModel.findById(req.params.id);
            if (!item) return res.status(404).json({ message: 'Registro não encontrado' });
            res.json(item);
        } catch (err) { res.status(500).json({ error: err.message }); }
    }
    static async create(req, res) {
        try { res.status(201).json(await EventoModel.create(req.body)); }
        catch (err) { res.status(500).json({ error: err.message }); }
    }
    static async update(req, res) {
        try { res.json(await EventoModel.update(req.params.id, req.body)); }
        catch (err) { res.status(500).json({ error: err.message }); }
    }
    static async delete(req, res) {
        try { await EventoModel.delete(req.params.id); res.status(204).send(); }
        catch (err) { res.status(500).json({ error: err.message }); }
    }
}

module.exports = EventoController;
