import User from './models/User.js';
import connectDB from './config/db.js';

const testCreateUser = async () => {
  try {
    await connectDB();
    const email = `test-${Date.now()}@example.com`;
    const user = await User.create({
      name: 'Test User',
      email: email,
      password: 'password123',
      role: 'student'
    });
    console.log('User created successfully:', user.email);
    process.exit(0);
  } catch (err) {
    console.error('Failed to create user:', err.message);
    process.exit(1);
  }
};

testCreateUser();
