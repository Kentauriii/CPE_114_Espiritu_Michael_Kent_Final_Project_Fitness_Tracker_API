const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('WorkoutExercise', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    workoutId: { type: DataTypes.INTEGER, allowNull: false },
    exerciseId: { type: DataTypes.INTEGER, allowNull: false },
    sets: { type: DataTypes.INTEGER, allowNull: true },
    reps: { type: DataTypes.INTEGER, allowNull: true },
    weightKg: { type: DataTypes.FLOAT, allowNull: true },
  }, { tableName: 'workout_exercises', timestamps: false });
};
