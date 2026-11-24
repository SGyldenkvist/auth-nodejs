import { Router } from 'express';
import { hashPassword, comparePassword } from '../util/passwordUtil.js';

const router = Router();

const users = [
    {
        id: 1,
        email: 'test@example.com',
        passwordHash: await hashPassword('hunter12')
    }
];

router.post('/auth/login', async (req, res) => {
    const { email, password } = req.body ?? {};

    if (typeof email !== 'string' || typeof password !== 'string' || !email || !password) {
        return res.status(400).send({ data: 'Email and password are required' });
    }

    const foundUser = users.find((user) => user.email === email);
    if (!foundUser){
        return res.status(401).send({ data: 'Invalid email or password'});
    }

    const isPasswordValid = await comparePassword(password, foundUser.passwordHash);
    if (!isPasswordValid){
        return res.status(401).send({
            data: 'Invalid email or password'
        });
    }


    //res.send({ data: 'Login route works' });
    req.session.userId = foundUser.id;
    
    res.send({ data: 'Login successful' });
});

export default router;