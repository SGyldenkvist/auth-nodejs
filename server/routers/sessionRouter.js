import { Router } from 'express';
import { comparePassword } from '../util/passwordUtil.js';
import db from '../database/connection.js';

const router = Router();

/*
const users = [
    {
        id: 1,
        email: 'test@example.com',
        passwordHash: await hashPassword('hunter12')
    }
];
*/


// ===== Login ===== 

router.post('/auth/login', async (req, res) => {
    const { email, password } = req.body ?? {};

    if (typeof email !== 'string' || typeof password !== 'string' || !email || !password) {
        return res.status(400).send({ data: 'Email and password are required' });
    }

    //const foundUser = users.find((user) => user.email === email);
    const foundUser = db.prepare('SELECT id, password_hash FROM users WHERE email = ?').get(email);
    if (!foundUser){
        return res.status(401).send({ data: 'Invalid email or password'});
    }

    //const isPasswordValid = await comparePassword(password, foundUser.passwordHash);
    const isPasswordValid = await comparePassword(password, foundUser.password_hash);
    if (!isPasswordValid){
        return res.status(401).send({
            data: 'Invalid email or password'
        });
    }


    //res.send({ data: 'Login route works' });
    req.session.userId = foundUser.id;

    res.send({ data: 'Login successful' });
});



// ===== Logout =====
router.post('/auth/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).send({ data: 'Logout failed'})
        }

        res.clearCookie('connect.sid');

        res.send({ data: 'Logout successful'});
    });
});

// ====== Session status ======
router.get('/auth/status', (req, res) => {
    if (!req.session.userId) {
        return res.send({ data: { isAuthenticated: false }});
    }

    res.send({ data: { isAuthenticated: true }});
});


export default router;