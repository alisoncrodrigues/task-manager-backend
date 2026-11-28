const Task = require('../models/Task');

const listarTasks = async (req, res) => {
    try {
        const tasks = await Task.find();
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
};

const buscarTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({ mensagem: 'Tarefa não encontrada' });
        }

        res.json(task);
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
};

const criarTask = async (req, res) => {
    try {
        const task = await Task.create(req.body);
        res.status(201).json(task);
    } catch (error) {
        res.status(400).json({ erro: error.message });
    }
};

const atualizarTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!task) {
            return res.status(404).json({ mensagem: 'Tarefa não encontrada' });
        }

        res.json(task);
    } catch (error) {
        res.status(400).json({ erro: error.message });
    }
};

const excluirTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({ mensagem: 'Tarefa não encontrada' });
        }

        res.json({ mensagem: 'Tarefa excluída com sucesso' });
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
};

module.exports = {
    listarTasks,
    buscarTask,
    criarTask,
    atualizarTask,
    excluirTask
};