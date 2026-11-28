const express = require('express');
const router = express.Router();

const {
    listarTasks,
    buscarTask,
    criarTask,
    atualizarTask,
    excluirTask
} = require('../controllers/taskController');

router.get('/', listarTasks);
router.get('/:id', buscarTask);
router.post('/', criarTask);
router.put('/:id', atualizarTask);
router.delete('/:id', excluirTask);

module.exports = router;