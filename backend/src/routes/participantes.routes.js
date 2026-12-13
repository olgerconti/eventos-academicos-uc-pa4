const router = require('express').Router();
const ctrl = require('../controllers/participantes.controller');

router.get('/', ctrl.listar);
router.post('/', ctrl.registrar);
router.put('/:id', ctrl.actualizar);
router.delete('/:id', ctrl.eliminar);

module.exports = router;