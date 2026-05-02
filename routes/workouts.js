const express = require('express');
const router = express.Router();
const {
  getAllWorkouts, getWorkoutById, createWorkout, updateWorkout, deleteWorkout,
  addExerciseToWorkout, removeExerciseFromWorkout
} = require('../controllers/workoutController');

router.get('/', getAllWorkouts);
router.get('/:id', getWorkoutById);
router.post('/', createWorkout);
router.put('/:id', updateWorkout);
router.delete('/:id', deleteWorkout);

// Relationship endpoints
router.post('/:id/exercises/:exerciseId', addExerciseToWorkout);
router.delete('/:id/exercises/:exerciseId', removeExerciseFromWorkout);

module.exports = router;
