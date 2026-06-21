const pool = require('./src/config/db');

const fixDatabase = async () => {
    try {
        console.log('🔍 Checking database schema...');
        
        // Add profile_image if not exists
        try {
            await pool.query('ALTER TABLE users ADD COLUMN profile_image LONGTEXT DEFAULT NULL');
            console.log('✅ Added profile_image column');
        } catch (err) {
            console.log('ℹ️ profile_image column already exists or other error');
        }

        // Add linkedin_url if not exists
        try {
            await pool.query('ALTER TABLE users ADD COLUMN linkedin_url VARCHAR(255) DEFAULT NULL');
            console.log('✅ Added linkedin_url column');
        } catch (err) {
            console.log('ℹ️ linkedin_url column already exists or other error');
        }

        console.log('🚀 Database schema is now up to date!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error fixing database:', error.message);
        process.exit(1);
    }
};

fixDatabase();
