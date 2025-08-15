// require('dotenv').config(); // 加载.env到process.env中
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
const userRoutes = require('./routes/user.routes');
const notebookRoutes = require('./routes/notebooks.routes')
const sequelize = require('./config/database'); // 引入数据库配置 
const cors = require("cors");

require('./models/index');//引入模型的入口文件,里面的代码也会顺带被执行

// 测试数据库连接
sequelize.authenticate()
  .then(() => {
    console.log('Database connection has been established successfully.');
  })
  .catch(err => {
    console.error('Unable to connect to the database:', err);
  }
  );

app.use(express.json()); // 解析JSON请求体
app.use(cors({
  origin: "http://localhost:5173", // 允许访问的域名
  method: "GET,POST,PUT,DELETE", // 允许的方法
  allowedHeaders: 'Content-Type,Authorization', // 允许的请求头
  credentials: true // 允许携带凭证（如cookies）
}));
// app.use(cors({
//   origin: '*',
//   methods: 'GET,POST,PUT,DELETE,PATCH,OPTIONS',
//   allowedHeaders: '*', // 允许所有头
//   credentials: true
// }))
app.use('/api/users', userRoutes); // 使用用户路由
app.use('/api/notebooks', notebookRoutes);
app.use('/api/memos', require('./routes/memos.routes')); // 使用备忘录路由

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

app.get('/', (req, res) => {
  res.send('Hello, World!');
});