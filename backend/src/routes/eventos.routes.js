const router = require('express').Router();
const ctrl = require('../controllers/eventos.controller');
const inscCtrl = require('../controllers/inscripciones.controller');

router.get('/', ctrl.listar);
router.get('/:id', ctrl.obtenerPorId);
router.post('/', ctrl.crear);
router.put('/:id', ctrl.actualizar);
router.delete('/:id', ctrl.eliminar);
router.get('/:id/inscritos', inscCtrl.listarPorEvento);

module.exports = router;