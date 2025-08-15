const { DataTypes } = require('sequelize');
const sequelize = require('../config/database'); // Assuming you have a database configuration file

const NoteBook = sequelize.define('Notebook', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    uId:{
        type:DataTypes.INTEGER,
        allowNull:false,
        references:{
            model:'users',
            key:'id'
        }
    }
}, {
    tableName: 'notebooks',
    timestamps: false, // 如果不需要createdAt和updatedAt字段，可以设置为false
});

NoteBook.associate=(models)=>{
    NoteBook.hasMany(models.Memo,{foreignKey:'nId'});
    NoteBook.belongsTo(models.User,{foreignKey:'uId'});
}

// NoteBook.sync()
// .then(() => { console.log("notebooks table created successfully."); })
// .catch(err => { console.error('Error creating notebooks table:', err); })

module.exports = NoteBook;