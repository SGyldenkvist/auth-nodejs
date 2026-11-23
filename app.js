import express from 'express';
const app = express();


import helmet from 'helmet';
app.use(helmet());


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

app.use('/auth', authenticationLimiter);





app.get('/', (req, res) => {
    res.send({ data: 'Auth node.js server is running' });
});


const PORT = process.env.PORT ?? 8080;

app.listen(PORT, () => {
    console.log("Server is running on port", PORT);
});