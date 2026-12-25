// Fills the local database with sample chefs and a demo user.
// Usage: npm run seed   (MongoDB must be running)
// WARNING: it deletes every chef and user in the target database first.
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const Chef = require('./models/Chef');
const User = require('./models/User');
const chefsData = require('../voila/src/data/chefsData.json');

const DEMO_PASSWORD = 'demo1234';

(async () => {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost/voila');
    await Promise.all([Chef.deleteMany({}), User.deleteMany({})]);
    const password = await bcrypt.hash(DEMO_PASSWORD, 10);

    for (const c of chefsData) {
        const { id, image, ...rest } = c;
        await Chef.create({ ...rest, main_image: image, email: `chef${id}@voila.demo`, password });
    }
    await User.create({
        email: 'user@voila.demo',
        password,
        name: 'Demo User',
        image_profilo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330',
        address: 'Via Toledo 1',
        zone: 'Napoli',
    });

    console.log(`Seeded ${chefsData.length} chefs and 1 user (password: ${DEMO_PASSWORD})`);
    await mongoose.disconnect();
})();
