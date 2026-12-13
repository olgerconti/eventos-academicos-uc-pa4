const router = require('express').Router();
const ctrl = require('../controllers/inscripciones.controller');

router.post('/', ctrl.inscribir);
router.delete('/:id', ctrl.anular);

module.exports = router;