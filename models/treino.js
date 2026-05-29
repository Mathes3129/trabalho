module.exports = (sequelize, DataTypes) => {
  const Treino = sequelize.define('Treino', {
    titulo: {
      type: DataTypes.STRING,
      allowNull: false
    },
    descricao: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    data: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      defaultValue: DataTypes.NOW
    }
  }, {
    tableName: 'Treinos'
  });

  Treino.associate = (models) => {
    Treino.belongsTo(models.Aluno, { foreignKey: 'alunoId', as: 'aluno' });
    Treino.belongsTo(models.Instrutor, { foreignKey: 'instrutorId', as: 'instrutor' });
    Treino.hasMany(models.TreinoExercicio, { foreignKey: 'treinoId', as: 'exercicios', onDelete: 'CASCADE' });
  };

  return Treino;
};
