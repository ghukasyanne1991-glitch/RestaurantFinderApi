import  jwt from 'jsonwebtoken';
import 'dotenv/config';

export  default (req, res, next) => {
    const header = req.headers.authorization;
    if (!header) return res.status(401).json({ success: false, error: 'No token' });

    const token = header.split(' ')[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch {
        return res.status(401).json({ success: false, error: 'Invalid token' });
    }
};
