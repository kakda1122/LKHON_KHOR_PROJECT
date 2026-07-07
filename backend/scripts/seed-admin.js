/**
 * Seed script to create an admin user.
 * Run: node backend/scripts/seed-admin.js
 * 
 * This uses Node.js crypto to generate a JWT secret and creates an admin account.
 */

const mysql = require('mysql2/promise');
const bcrypt = require('bcrypt');
const crypto = require('crypto');

async function seed() {
  // 1. Connect to database
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASS || 'Hello@123',
    database: process.env.DB_NAME || 'khmer_lkhon',
  });

  console.log('✅ Connected to database');

  // 2. Check if admin already exists
  const [existing] = await connection.execute(
    'SELECT * FROM users WHERE email = ?',
    ['admin@lkhonkhol.com']
  );

  if (existing.length > 0) {
    console.log('ℹ️  Admin user already exists:');
    console.log(`   Email: admin@lkhonkhol.com`);
    console.log(`   Role: ${existing[0].role}`);
    await connection.end();
    return;
  }

  // 3. Create admin user
  const hashedPassword = await bcrypt.hash('Admin@123', 10);
  const [result] = await connection.execute(
    'INSERT INTO users (email, password, name, role, created_at) VALUES (?, ?, ?, ?, NOW())',
    ['admin@lkhonkhol.com', hashedPassword, 'Lkhon Khol Admin', 'superadmin']
  );

  console.log('✅ Admin user created successfully!');
  console.log('');
  console.log('📋 Admin Login Credentials:');
  console.log('   ┌──────────────────────────────┐');
  console.log('   │ Email:    admin@lkhonkhol.com │');
  console.log('   │ Password: Admin@123           │');
  console.log('   └──────────────────────────────┘');
  console.log('');
  console.log('🌐 Login at: http://localhost:5173/login');
  console.log('📊 Admin Dashboard: http://localhost:5173/admin');

  await connection.end();
}

seed().catch(err => {
  console.error('❌ Error:', err.message);
  process.exit(1);
});