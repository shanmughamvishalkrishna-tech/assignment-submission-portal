import User from './models/User.js';
import connectDB from './config/db.js';

const listUsers = async () => {
  try {
    await connectDB();
    const users = await User.findAll({ attributes: ['email', 'name', 'role'] });
    console.log('Current Users in DB:');
    users.forEach(u => console.log(`- ${u.email} (${u.role})`));
    process.exit(0);
  } catch (err) {
    console.error('Failed to list users:', err.message);
    process.exit(1);
  }
};

listUsers();
