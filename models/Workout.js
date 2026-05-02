const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('Workout', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    title: { type: DataTypes.STRING, allowNull: false },
    date: { type: DataTypes.DATEONLY, allowNull: false },
    durationMinutes: { type: DataTypes.INTEGER, allowNull: false },
    notes: { type: DataTypes.TEXT, allowNull: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
  }, { tableName: 'workouts', timestamps: true });
};
