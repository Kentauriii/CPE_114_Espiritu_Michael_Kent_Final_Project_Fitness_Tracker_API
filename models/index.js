const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST,
    dialect: 'mysql',
    logging: false,
  }
);

const User = require('./User')(sequelize);
const Workout = require('./Workout')(sequelize);
const Exercise = require('./Exercise')(sequelize);
const WorkoutExercise = require('./WorkoutExercise')(sequelize);

// One-to-Many: User hasMany Workouts
User.hasMany(Workout, { foreignKey: 'userId', as: 'workouts' });
Workout.belongsTo(User, { foreignKey: 'userId', as: 'user' });

// Many-to-Many: Workout <-> Exercise through WorkoutExercise
Workout.belongsToMany(Exercise, { through: WorkoutExercise, foreignKey: 'workoutId', as: 'exercises' });
Exercise.belongsToMany(Workout, { through: WorkoutExercise, foreignKey: 'exerciseId', as: 'workouts' });

module.exports = { sequelize, User, Workout, Exercise, WorkoutExercise };
