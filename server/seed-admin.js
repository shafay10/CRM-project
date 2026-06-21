const pool = require('./src/config/db');
const bcrypt = require('bcrypt');

const seedAdmin = async () => {
    try {
        const email = 'admin@example.com';
        const password = 'admin123';
        const salt = await bcrypt.genSalt(10);
        const hash = await bcrypt.hash(password, salt);

        // Check if exists
        const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
        
        if (rows.length > 0) {
            // Update password to be sure
            await pool.query('UPDATE users SET password_hash = ?, role = "Admin" WHERE email = ?', [hash, email]);
            console.log('✅ Admin password reset to: admin123');
        } else {
            // Insert new
            await pool.query(
                'INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)',
                ['Admin User', email, hash, 'Admin']
            );
            console.log('✅ Admin user created with password: admin123');
        }
        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding admin:', error.message);
        process.exit(1);
    }
};

seedAdmin();
