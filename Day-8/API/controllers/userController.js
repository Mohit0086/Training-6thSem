import bcrypt from "bcryptjs";
import { User } from "./../model/User.js";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
    const { name, email, password } = req.body;
    let checkUser = await User.findOne({ email });
    if (!checkUser) {
        let hasPassword = await bcrypt.hash(password, 10);
        let user = await User.create({ name, email, password: hasPassword });
        res.json({
            message: "Registered successfully",
            status: true,
            user: user,
        });
    } else {
        res.json({ message: "User Already Exists", status: false });
    }
};

export const login = async (req, res) => {
    const { email, password } = req.body;
    let checkUser = await User.findOne({ email });
    if (!checkUser) {
        res.json({ message: "User Not Found", status: false });
        return;
    } else {
        let checkPassword = await bcrypt.compare(password, checkUser.password);
        if (checkPassword) {
            let token = jwt.sign({ user: checkUser }, "ABCD");
            res.json({ message: "Valid user", status: true, token: token });
        } else {
            res.json({ message: "Invalid password", status: false });
        }
    }
};