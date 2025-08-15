const sequelize = require('../config/database'); // Assuming you have a database configuration file
const { DataTypes } = require('sequelize');

const Memo = sequelize.define('Memo', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    content: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    nId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'notebooks',
            key: 'id',
        }
    }
}, {
    timestamps: false,
    tableName: "memos"
});

Memo.associate = (models) => {
    Memo.belongsTo(models.NoteBook, { foreignKey: 'nId' });
}

// Memo.sync()
//     .then(() => { console.log("memos table created successfully."); })
//     .catch(err => { console.error("") }).catch(err => { console.error('Error creating memos table:', err); })

module.exports = Memo;