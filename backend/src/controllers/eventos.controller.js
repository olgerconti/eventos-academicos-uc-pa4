const { EventosService } = require('../services/eventos.service');

exports.listar = async (req, res, next) => {
  try {
    const data = await EventosService.listar(req.query.q);
    res.status(200).json(data);
  } catch (err) { next(err); }
};

exports.obtenerPorId = async (req, res, next) => {
  try {
    const data = await EventosService.obtenerPorId(req.params.id);
    res.status(200).json(data);
  } catch (err) { next(err); }
};

exports.crear = async (req, res, next) => {
  try {
    const data = await EventosService.crear(req.body);
    res.status(201).json(data);
  } catch (err) { next(err); }
};

exports.actualizar = async (req, res, next) => {
  try {
    const data = await EventosService.actualizar(req.params.id, req.body);
    res.status(200).json(data);
  } catch (err) { next(err); }
};

exports.eliminar = async (req, res, next) => {
  try {
    await EventosService.eliminar(req.params.id);
    res.status(204).send();
  } catch (err) { next(err); }
};