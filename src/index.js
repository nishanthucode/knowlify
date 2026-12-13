"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const db_1 = require("./db");
const express_1 = __importDefault(require("express"));
const app = (0, express_1.default)();
app.post("/signup", async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;
    try {
        await db_1.userModel.create({
            name: username,
            password: password
        });
        res.status(200).json({
            message: "signed-up successfully"
        });
    }
    catch (e) {
        console.log("user already exists");
    }
});
app.listen(3000);
//# sourceMappingURL=index.js.map