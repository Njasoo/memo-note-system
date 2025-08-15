const { Op } = require('sequelize');
const model = require('../models/user.model');
const bcrypt = require('bcrypt');

exports.register = async (req, res) => {
    let { username, password, repassword } = req.body;
    try {
        // 检查用户名是否已存在
        const existingUser = await model.findOne({ where: { username } });
        if (existingUser) {
            return res.status(400).json({ code: 1, msg: '用户名已存在' });
        }

        // 检查密码和确认密码是否匹配
        if (password !== repassword) {
            return res.status(400).json({ code: 1, msg: '两次输入的密码不同' });
        }

        // bcrypt加密密码
        const hashedPassword = await bcrypt.hash(password, 10);
        // 更新密码为加密后的密码
        password = hashedPassword;

        // 创建新用户
        const newUser = await model.create({ username, password });
        res.status(201).json({ code: 0, msg: '用户注册成功', userId: newUser.id });
    } catch (error) {
        console.error('Error registering user:', error);
        res.status(500).json({ code: -1, msg: '内部服务器错误' });
    }
};

exports.login = async (req, res) => {
    const { username, password } = req.body;
    console.log('Login attempt:', { username, password });

    try {
        // 查找用户
        const user = await model.findOne({ where: { username } });
        if (!user) {
            return res.status(401).json({ code: 1, msg: '用户名或密码错误' });
        }

        // 验证密码
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ code: 1, msg: '用户名或密码错误' });
        }

        return res.status(200).json({ code: 0, msg: '登录成功', userId: user.id });
    } catch (error) {
        console.error('Error logging in user:', error);
        res.status(500).json({ code: -1, msg: '内部服务器错误' });
    }
}

exports.delete = async (req, res) => {
    const { username } = req.body;

    try {
        // 删除用户
        await model.destroy({ where: { username } });
        return res.status(200).json({ code: 0, msg: '用户删除成功' });
    } catch (error) {
        console.error('Error deleting user:', error);
        return res.status(500).json({ code: -1, msg: '内部服务器错误' });
    }
};

exports.get = async (req, res) => {
    const { name } = req.query;
    try {
        // 根据相似的用户名查询用户
        const users = await model.findAll({
            where: {
                username: {
                    [Op.like]: `%${name}%`
                }
            }
        });
        return res.status(200).json({ data: users });
    } catch (error) {
        console.error('Error fetching users:', error);
        return res.status(500).json({ code: -1, msg: '内部服务器错误' });
    }
};

exports.update = async (req, res) => {
    const { id, oldPassword, password, repassword } = req.body;

    try {
        const user = await model.findByPk(id);
        if (oldPassword && !(await bcrypt.compare(oldPassword, user.password))) {
            return res.status(400).json({ code: 1, msg: '旧密码不正确' });
        }
        if (password !== repassword) {
            return res.status(400).json({ code: 1, msg: '密码和确认密码不匹配' });
        }

        // 更新用户信息
        if (password) {
            user.password = await bcrypt.hash(password, 10);
        }
        await user.save();

        return res.status(200).json({ code: 0, msg: '用户信息更新成功' });
    } catch (error) {
        console.error('Error updating user:', error);
        return res.status(500).json({ code: -1, msg: '内部服务器错误' });
    }
}
