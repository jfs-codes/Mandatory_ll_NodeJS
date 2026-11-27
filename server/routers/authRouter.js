import { Router } from 'express';

const router = Router();

// Temp until i have database
const users = [];

const saltRounds = 14;

router.get("api/auth/signup", (req, res) => {
    const { email, password } = req.body ?? {};

    if (!email || !password){
        return res.status(400).send({ error: "Password must be at least 8 characters"})
    }
})

export default router;