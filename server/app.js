import 'dotenv/config';

import express from 'express';
const app = express();

app.use(express.json());

import cors from 'cors';
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));


import helmet from 'helmet';
app.use(helmet());


import session from 'express-session';
app.use(session({
    secret: process.env.SESSION_KEY,
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false,
    }
}));


import { rateLimit } from 'express-rate-limit';
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    ipv6Subnet: 56
});
app.use(limiter);


const authenticationLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    ipv6Subnet: 56
});

app.use('/auth/login', authenticationLimiter);


/*
app.get('/session-test', (req, res) => {
    
    req.session.visits = (req.session.visits || 0) + 1;

    res.send({
        visits: req.session.visits
    });
});
*/


import authRouter from './routers/authRouter.js';
app.use(authRouter);

import sessionRouter from './routers/sessionRouter.js';
app.use(sessionRouter);

app.get('/', (req, res) => {
    res.send({ data: 'Auth node.js server is running' });
});


const PORT = process.env.PORT ?? 8080;

app.listen(PORT, () => {
    console.log("Server is running on port", PORT);
});