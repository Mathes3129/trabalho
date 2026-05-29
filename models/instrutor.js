module.exports = (sequelize, DataTypes) => {
  const Instrutor = sequelize.define('Instrutor', {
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
    especialidade: {
      type: DataTypes.STRING,
      allowNull: true
    }
  }, {
    tableName: 'Instrutores'
  });

  Instrutor.associate = (models) => {
    Instrutor.hasMany(models.Treino, { foreignKey: 'instrutorId', as: 'treinos' });
  };

  return Instrutor;
};
