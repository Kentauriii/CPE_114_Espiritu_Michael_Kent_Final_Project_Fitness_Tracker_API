const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('Exercise', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    muscleGroup: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT, allowNull: true },
  }, { tableName: 'exercises', timestamps: true });
};
