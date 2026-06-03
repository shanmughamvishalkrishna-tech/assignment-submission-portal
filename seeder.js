import dotenv from 'dotenv';
import User from './models/User.js';
import connectDB, { sequelize } from './config/db.js';

dotenv.config();

const seedUsers = async () => {
  try {
    await connectDB();
    
    // Sync database and force drop existing tables
    await sequelize.sync({ force: true });

    const users = [
      {
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'admin123',
        role: 'admin',
      },
      {
        name: 'Student User',
        email: 'student@example.com',
        password: 'student123',
        role: 'student',
      },
    ];

    // Bulk create users (hooks will still run if individualHooks is true)
    await User.bulkCreate(users, { individualHooks: true });

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`Error with seeding: ${error}`);
    process.exit(1);
  }
};

seedUsers();
