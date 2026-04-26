const jwt = require('jsonwebtoken');

// Secret key for JWT signing and encryption
const secretKey = process.env.JWT_SECRET || 'your_secret_key';

/**
 * Generates a JWT token for a user.
 * @param {Object} user - The user object.
 * @returns {string} - The generated JWT token.
 */
function generateToken(user) {
    const payload = { id: user.id, email: user.email };
    return jwt.sign(payload, secretKey, { expiresIn: '1h' }); // Token expires in 1 hour
}

/**
 * Verifies a given JWT token.
 * @param {string} token - The JWT token to verify.
 * @returns {Object} - The decoded payload if verified, else throws an error.
 */
function verifyToken(token) {
    return jwt.verify(token, secretKey);
}

module.exports = { generateToken, verifyToken };