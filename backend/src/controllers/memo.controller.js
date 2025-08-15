const sequelize = require("../config/database");
const model = require("./../models/memo.model");
const { Op } = require("sequelize")

exports.get = async (req, res) => {
    const { nId } = req.query;
    try {
        const memos = await model.findAll({
            where: {
                nId: nId
            }
        });
        console.log(memos);
        res.status(200).json({ code: 2, data: memos, msg: "memos查询成功" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ code: -1, msg: "数据库错误" });
    }
}

exports.put = async (req, res) => {
    const { id, title, content } = req.body;
    try {
        await model.update({ title: title, content: content }, {
            where: {
                id: id
            }
        })
        res.status(200).json({ code: 0, msg: `${id}修改成功` })
    } catch (error) {
        console.error(error);
        res.status(500).json({ code: -1, msg: "数据库错误" });
    }
}

exports.post = async (req, res) => {
    const { title, content, nId } = req.body
    try {
        const newMemo = await model.create({
            title: title,
            content: content,
            nId: nId
        })
        res.status(200).json({
            code: 2,
            data: newMemo,
            msg: "便签添加成功"
        })
    } catch (error) {
        console.error(error);
        res.status(500).json({ code: -1, msg: "数据库错误" });
    }
}

exports.delete = async (req, res) => {
    const { id } = req.body
    try {
        await model.destroy({
            where: {
                id: id
            }
        })
        res.status(200).json({ code: 2, msg: `${id}删除成功` });
    } catch (error) {
        console.error(error);
        res.status(500).json({ code: -1, msg: "数据库错误" });
    }
}

exports.getMemoById = async (req, res) => {
    const { id } = req.query;
    try {
        const memo = await model.findOne({
            where: {
                id: id
            }
        });
        if (memo == null) {
            return res.status(400).json({ code: 1, msg: "memo获取失败" });
        }
        res.status(200).json({ code: 2, msg: "memo获取成功", data: memo });
    } catch (error) {
        console.error(error);
        res.status(500).json({ code: -1, msg: "数据库错误" });
    }
}