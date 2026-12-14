const bcrypt = require('bcryptjs');
const { User } = require('../models');

// 1. Tạo người dùng mới
const createUser = async (req, res) => {
    try {
        const { name, email, password, phone, birthday, gender, type, address } = req.body;
        const hashedPassword = password ? bcrypt.hashSync(password, 10) : null;

        const newUser = await User.create({
            name,
            email,
            password: hashedPassword,
            phone,
            birthday,
            gender,
            type,
            address
        });

        const { password: _, ...userWithoutPassword } = newUser.toJSON();
        res.status(201).json(userWithoutPassword);
    } catch (err) {
        res.status(500).json({ error: 'Lỗi khi tạo người dùng', details: err.message });
    }
};

// 2. Lấy danh sách người dùng (hỗ trợ cả ?page= & ?skip=)
const getPaginationUsers = async (req, res) => {
    try {
        const limitNum = Math.max(parseInt(req.query.limit, 10) || 10, 1);
        let offsetNum = 0;

        if (req.query.page !== undefined) {
            const pageNum = Math.max(parseInt(req.query.page, 10) || 1, 1);
            offsetNum = (pageNum - 1) * limitNum;
        } else if (req.query.skip !== undefined) {
            offsetNum = Math.max(parseInt(req.query.skip, 10) || 0, 0);
        }

        const users = await User.findAll({
            attributes: { exclude: ['password'] },
            offset: offsetNum,
            limit: limitNum,
            order: [['id', 'ASC']]
        });

        // Chặn trình duyệt cache trả về 304
        res.set('Cache-Control', 'no-store');
        res.status(200).json(users);
    } catch (err) {
        res.status(500).json({ error: 'Lỗi khi lấy danh sách người dùng', details: err.message });
    }
};

// 3. Lấy chi tiết 1 người dùng theo id
const getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findByPk(id, {
            attributes: { exclude: ['password'] }
        });
        if (!user) {
            return res.status(404).json({ error: 'Người dùng không tồn tại' });
        }
        res.status(200).json(user);
    } catch (err) {
        res.status(500).json({ error: 'Lỗi khi lấy chi tiết người dùng', details: err.message });
    }
};

// 4. Cập nhật người dùng
const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, password, phone, birthday, gender, type, address } = req.body;
        const user = await User.findByPk(id);
        if (!user) {
            return res.status(404).json({ error: 'Người dùng không tồn tại' });
        }

        const updateData = { name, email, phone, birthday, gender, type, address };
        // Chỉ cập nhật và mã hóa mật khẩu nếu FE có gửi mật khẩu mới
        if (password && password.trim() !== '') {
            updateData.password = bcrypt.hashSync(password, 10);
        }

        await user.update(updateData);
        const { password: _, ...userWithoutPassword } = user.toJSON();
        res.status(200).json(userWithoutPassword);
    } catch (err) {
        res.status(500).json({ error: 'Lỗi khi cập nhật người dùng', details: err.message });
    }
};

// 5. Xóa người dùng
const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findByPk(id);
        if (!user) {
            return res.status(404).json({ error: 'Người dùng không tồn tại' });
        }
        await user.destroy();
        res.status(200).json({ message: 'Người dùng đã được xóa thành công' });
    } catch (err) {
        res.status(500).json({ error: 'Lỗi khi xóa người dùng', details: err.message });
    }
};

module.exports = {
    createUser,
    getPaginationUsers,
    getUserById,
    updateUser,
    deleteUser
};