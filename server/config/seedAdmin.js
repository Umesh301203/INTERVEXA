const bcrypt = require('bcryptjs');
const User = require('../models/User');

const DEFAULT_ADMIN = {
  name: 'Umesh Vavdara',
  email: 'vavdaraumesh14@gmail.com',
  role: 'admin',
};

/**
 * Safely initializes the default admin account on startup if it does not exist.
 * Reads ADMIN_PASSWORD from environment variables and never logs credentials.
 */
const seedDefaultAdmin = async () => {
  try {
    const existingAdmin = await User.findOne({ email: DEFAULT_ADMIN.email });
    if (existingAdmin) {
      return;
    }

    const adminPassword = process.env.ADMIN_PASSWORD;
    if (!adminPassword || !adminPassword.trim()) {
      console.warn(
        'ADMIN_PASSWORD is not set. Skipping default admin initialization.'
      );
      return;
    }

    if (adminPassword.length < 6) {
      console.warn(
        'ADMIN_PASSWORD must be at least 6 characters. Skipping default admin initialization.'
      );
      return;
    }

    const hashedPassword = await bcrypt.hash(adminPassword, 12);

    await User.create({
      name: DEFAULT_ADMIN.name,
      email: DEFAULT_ADMIN.email,
      password: hashedPassword,
      role: DEFAULT_ADMIN.role,
    });

    console.log('Default admin account initialized.');
  } catch (error) {
    console.error(`Admin seed error: ${error.message}`);
  }
};

module.exports = seedDefaultAdmin;
