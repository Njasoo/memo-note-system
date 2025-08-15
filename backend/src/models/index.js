//this file is aim to deal with the association between models
const User = require("./user.model")
const NoteBook = require("./notebook.model")
const Memo = require("./memo.model");
const sequelize = require("../config/database");

//User有很多NoteBook,而NoteBook属于User,在建立以来的时候NoteBook要先加载完,User才能调用自己的associate,同理NoteBook也要先等User加载完
//这就是一种典型的循环依赖
//要解决这个问题,方法就是先把所有模型都加载完,具体操作就是把所有模型放在同一个对象models里面
const models = {
    User,
    NoteBook,
    Memo
};

const modelNames = Object.keys(models)
modelNames.forEach(modelName => {
    if (models[modelName].associate) {
        models[modelName].associate(models)
    }
})

sequelize.sync({ alter: true })
    .then(() => { console.log("synchronization of all models is complete.") })
    .catch(error => { console.error(error) })