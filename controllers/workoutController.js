const { Workout, User, Exercise } = require('../models');

const getAllWorkouts = async (req, res, next) => {
  try {
    const workouts = await Workout.findAll({ include: [{ association: 'user' }] });
    res.json(workouts);
  } catch (err) { next(err); }
};

const getWorkoutById = async (req, res, next) => {
  try {
    const workout = await Workout.findByPk(req.params.id, {
      include: [{ association: 'user' }, { association: 'exercises' }]
    });
    if (!workout) return res.status(404).json({ error: 'Workout not found.' });
    res.json(workout);
  } catch (err) { next(err); }
};

const createWorkout = async (req, res, next) => {
  try {
    const { title, date, durationMinutes, notes, userId } = req.body;
    if (!title || !date || !durationMinutes || !userId)
      return res.status(400).json({ error: 'title, date, durationMinutes, and userId are required.' });
    const user = await User.findByPk(userId);
    if (!user) return res.status(404).json({ error: 'User not found.' });
    const workout = await Workout.create({ title, date, durationMinutes, notes, userId });
    res.status(201).json(workout);
  } catch (err) { next(err); }
};

const updateWorkout = async (req, res, next) => {
  try {
    const workout = await Workout.findByPk(req.params.id);
    if (!workout) return res.status(404).json({ error: 'Workout not found.' });
    await workout.update(req.body);
    res.json(workout);
  } catch (err) { next(err); }
};

const deleteWorkout = async (req, res, next) => {
  try {
    const workout = await Workout.findByPk(req.params.id);
    if (!workout) return res.status(404).json({ error: 'Workout not found.' });
    await workout.destroy();
    res.json({ message: 'Workout deleted.' });
  } catch (err) { next(err); }
};

// Relationship endpoints
const addExerciseToWorkout = async (req, res, next) => {
  try {
    const workout = await Workout.findByPk(req.params.id);
    if (!workout) return res.status(404).json({ error: 'Workout not found.' });
    const exercise = await Exercise.findByPk(req.params.exerciseId);
    if (!exercise) return res.status(404).json({ error: 'Exercise not found.' });
    const { sets, reps, weightKg } = req.body;
    await workout.addExercise(exercise, { through: { sets, reps, weightKg } });
    res.status(201).json({ message: `Exercise "${exercise.name}" added to workout.` });
  } catch (err) { next(err); }
};

const removeExerciseFromWorkout = async (req, res, next) => {
  try {
    const workout = await Workout.findByPk(req.params.id);
    if (!workout) return res.status(404).json({ error: 'Workout not found.' });
    const exercise = await Exercise.findByPk(req.params.exerciseId);
    if (!exercise) return res.status(404).json({ error: 'Exercise not found.' });
    await workout.removeExercise(exercise);
    res.json({ message: `Exercise "${exercise.name}" removed from workout.` });
  } catch (err) { next(err); }
};

module.exports = {
  getAllWorkouts, getWorkoutById, createWorkout, updateWorkout, deleteWorkout,
  addExerciseToWorkout, removeExerciseFromWorkout
};
