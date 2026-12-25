const jwt = require('jsonwebtoken');
const SECRET_KEY = process.env.JWT_SECRET || 'dev_secret_change_me';

const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: 'Accesso negato. Token mancante.' });
    }

    jwt.verify(token, SECRET_KEY, (err, user) => {
        if (err) return res.status(403).json({ message: 'Token non valido.' });

        req.user = user;
        next();
    });
};

module.exports = authenticateToken;
