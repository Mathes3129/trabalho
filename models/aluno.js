module.exports = (sequelize, DataTypes) => {
  const Aluno = sequelize.define('Aluno', {
    nome: {
      type: DataTypes.STRING,
      allowNull: false
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: { isEmail: true }
    },
    telefone: {
      type: DataTypes.STRING,
      allowNull: true
    },
    dataNascimento: {
      type: DataTypes.DATEONLY,
      allowNull: true
    }
  }, {
    tableName: 'Alunos'
  });

  Aluno.associate = (models) => {
    Aluno.hasMany(models.Treino, { foreignKey: 'alunoId', as: 'treinos' });
  };

  return Aluno;
};
