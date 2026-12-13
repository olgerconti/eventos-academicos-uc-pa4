const participantesService = require('../services/participantes.service');

exports.listar = async (req, res, next) => {
  try {
    const data = await participantesService.listar();
    res.status(200).json(data);
  } catch (err) { next(err); }
};

exports.registrar = async (req, res, next) => {
  try {
    const data = await participantesService.registrar(req.body);
    res.status(201).json(data);
  } catch (err) { next(err); }
};

exports.actualizar = async (req, res, next) => {
  try {
    const data = await participantesService.actualizar(req.params.id, req.body);
    res.status(200).json(data);
  } catch (err) { next(err); }
};

exports.eliminar = async (req, res, next) => {
  try {
    await participantesService.eliminar(req.params.id);
    res.status(204).send();
  } catch (err) { next(err); }
};