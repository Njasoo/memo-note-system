const { Sequelize } = require('sequelize');
const path = require('path'); // 引入node内置的path模块

// 拼接项目根目录下的.env路径（根据你的实际目录结构调整）
const envPath = path.resolve(__dirname, '../../.env'); // 路径要完整, 才能正确加载.env文件
require('dotenv').config({ path: envPath }); // 加载.env到process.env中

console.log('Database configuration loaded:', {
  DB_NAME: process.env.DB_NAME,
  DB_USER: process.env.DB_USER,
  DB_HOST: process.env.DB_HOST,
  DB_PORT: process.env.DB_PORT,
  DB_DIALECT: process.env.DB_DIALECT,
  DB_POOL_MAX: process.env.DB_POOL_MAX,
  DB_POOL_MIN: process.env.DB_POOL_MIN,
});

const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASSWORD, {
  host: process.env.DB_HOST,
  dialect: process.env.DB_DIALECT,
});

module.exports = sequelize;