const { DataTypes } = require('sequelize');
const sequelize = require('../config/database'); // Assuming you have a database configuration file

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  username: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  }
}, {
  timestamps: false, // 如果不需要createdAt和updatedAt字段，可以设置为false
  tableName: 'users', // Specify the table name if it differs from the model name
});

User.associate=(models)=>{
  User.hasMany(models.NoteBook,{foreignKey:'uId'});
}


//同步在入口文件完成
// sequelize.sync() // This will create the table if it doesn't exist
//   .then(() => console.log('User table created successfully'))
//   .catch(err => console.error('Error creating User table:', err));

module.exports = User;