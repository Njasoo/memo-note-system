const sequelize = require("../config/database");
const model = require("./../models/notebook.model");
const { Op } = require('sequelize');

exports.get = async (req, res) => {
    const { bookname } = req.query;
    try {
        const books = await model.findAll({
            where: {
                title: {
                    [Op.like]: `%${bookname}%`
                }
            }
        });
        res.status(200).json({ code: books, msg: "获取成功" });
    } catch (error) {
        console.error('Error fetching notebooks:', error);
        res.status(500).json({ code: -1, msg: '内部服务器错误' });
    }
};

exports.addbook = async (req, res) => {
    const { title, description, uid } = req.body;
    try {
        const book = await model.findOne({
            where: {
                title: title
            }
        });
        if (book) {
            return res.status(400).json({ code: 1, msg: "笔记名重复" });
        }
        const newbook = await model.create({
            title: title,
            description: description,
            uId: uid
        });
        res.status(200).json({
            code: 0,
            msg: "笔记本添加成功",
            id: newbook.id
        });
    } catch (error) {
        console.error('Error fetching notebooks:', error);
        res.status(500).json({ code: -1, msg: '内部服务器错误' });
    }
};

exports.deleteBook = async (req, res) => {
    const { id } = req.body;
    try {
        await model.destroy({
            where: {
                id: id
            }
        });
        res.status(200).json({ code: 2, msg: `id=${id}删除成功` });
    } catch (error) {
        console.error(error);
        res.status(500).json({ code: -1, msg: "数据库错误" });
    }
}

exports.change = async (req, res) => {
    const { id, title, description } = req.body;
    try {
        if (!title || !description) {
            return res.status(400).json({ code: 1, msg: "内容不能为空" });
        }
        const tmp = await model.findOne({
            where: {
                title: title
            }
        })
        if (tmp) {
            return res.status(400).json({ code: 1, msg: "标题不能重复" });
        }
        const [results, metadata] = await sequelize.query("update notebooks set title=?,description=? where id=?", {
            replacements: [title, description, id]
        });//试一下用原始查询
        console.log(`results:${results},metadata:${metadata}`);
        res.status(200).json({ code: 0, msg: `${id}修改成功` })
    } catch (error) {
        console.error(error);
        res.status(500).json({ code: -1, msg: "数据库错误" });
    }
};

exports.searchByUserId = async (req, res) => {
    const { uid } = req.query;
    try {
        const notebooks = await model.findAll({
            where: {
                uId: uid
            }
        })
        res.status(200).json({ code: 2, msg: "笔记本获取成功", data: notebooks }); //code:2代表一些成功的但不需要弹出的信息
    } catch (error) {
        console.error(error);
        res.status(500).json({ code: -1, msg: "数据错误" });
    }
};