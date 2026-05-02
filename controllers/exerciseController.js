const { Exercise } = require('../models');

const getAllExercises = async (req, res, next) => {
  try {
    const exercises = await Exercise.findAll();
    res.json(exercises);
  } catch (err) { next(err); }
};

const getExerciseById = async (req, res, next) => {
  try {
    const exercise = await Exercise.findByPk(req.params.id, { include: [{ association: 'workouts' }] });
    if (!exercise) return res.status(404).json({ error: 'Exercise not found.' });
    res.json(exercise);
  } catch (err) { next(err); }
};

const createExercise = async (req, res, next) => {
  try {
    const { name, muscleGroup, description } = req.body;
    if (!name || !muscleGroup) return res.status(400).json({ error: 'name and muscleGroup are required.' });
    const exercise = await Exercise.create({ name, muscleGroup, description });
    res.status(201).json(exercise);
  } catch (err) { next(err); }
};

const updateExercise = async (req, res, next) => {
  try {
    const exercise = await Exercise.findByPk(req.params.id);
    if (!exercise) return res.status(404).json({ error: 'Exercise not found.' });
    await exercise.update(req.body);
    res.json(exercise);
  } catch (err) { next(err); }
};

const deleteExercise = async (req, res, next) => {
  try {
    const exercise = await Exercise.findByPk(req.params.id);
    if (!exercise) return res.status(404).json({ error: 'Exercise not found.' });
    await exercise.destroy();
    res.json({ message: 'Exercise deleted.' });
  } catch (err) { next(err); }
};

module.exports = { getAllExercises, getExerciseById, createExercise, updateExercise, deleteExercise };
