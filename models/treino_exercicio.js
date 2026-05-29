module.exports = (sequelize, DataTypes) => {
  const TreinoExercicio = sequelize.define('TreinoExercicio', {
    nomeExercicio: {
      type: DataTypes.STRING,
      allowNull: false
    },
    series: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 3
    },
    repeticoes: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 12
    }
  }, {
    tableName: 'TreinoExercicios'
  });

  TreinoExercicio.associate = (models) => {
    TreinoExercicio.belongsTo(models.Treino, { foreignKey: 'treinoId', as: 'treino' });
  };

  return TreinoExercicio;
};
