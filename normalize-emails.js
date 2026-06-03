import User from './models/User.js';
import connectDB from './config/db.js';

const normalizeEmails = async () => {
  try {
    await connectDB();
    const users = await User.findAll();
    for (const user of users) {
      if (user.email !== user.email.toLowerCase()) {
        console.log(`Normalizing: ${user.email} -> ${user.email.toLowerCase()}`);
        user.email = user.email.toLowerCase();
        await user.save();
      }
    }
    console.log('All emails normalized.');
    process.exit(0);
  } catch (err) {
    console.error('Failed to normalize emails:', err.message);
    process.exit(1);
  }
};

normalizeEmails();
