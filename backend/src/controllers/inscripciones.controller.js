const inscripcionesService = require('../services/inscripciones.service');

exports.listarPorEvento = async (req, res, next) => {
  try {
    const data = await inscripcionesService.listarInscritosPorEvento(req.params.id);
    res.status(200).json(data);
  } catch (err) { next(err); }
};

exports.inscribir = async (req, res, next) => {
  try {
    const data = await inscripcionesService.inscribir(req.body);
    res.status(201).json(data);
  } catch (err) { next(err); }
};

exports.anular = async (req, res, next) => {
  try {
    await inscripcionesService.anular(req.params.id);
    res.status(204).send();
  } catch (err) { next(err); }
};