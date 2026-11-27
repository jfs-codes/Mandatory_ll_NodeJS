import { Router } from 'express';
import bcrypt from 'bcrypt';
import db from "../database/connection.js";

const router = Router();

const saltRounds = 14;

router.post("/api/auth/signup", async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).send({ errorMessage: "You must enter both e-mail and password" });   
    }

    const exisitingUser = db.prepare("SELECT * FROM users WHERE email = ?;").get(email);

    if(exisitingUser) {
        return res.status(400).send({ errorMessage: "Email is already registered" });
    }

    const passwordHash = await bcrypt.hash(password, saltRounds);

    db.prepare("INSERT INTO users (email, password_hash) VALUES (?, ?);").run(email, passwordHash);

    res.send({ data: {email} });
});

router.post("/api/auth/login", async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).send({ errorMessage: "You must enter both e-mail and password" });   
    }

    const user = db.prepare("SELECT * FROM users WHERE email = ?;").get(email);

    if (!user) {
        return res.status(401).send({ errorMessage: "No account found with that e-mail" });
    }

    const isSamePassword = await bcrypt.compare(password, user.password_hash);

    if (!isSamePassword) {
        return res.status(401).send({ errorMessage: "Wrong password" });
    }

    req.session.userId = user.id;

    delete user.password_hash;

    res.send({ data: user });
})

export default router;