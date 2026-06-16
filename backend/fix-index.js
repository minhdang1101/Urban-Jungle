const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const fixIndex = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        const collection = mongoose.connection.collection('users');

        // List indexes
        try {
            const indexes = await collection.indexes();
            console.log('Current indexes:', indexes);

            const usernameIndex = indexes.find(idx => idx.name === 'username_1');
            if (usernameIndex) {
                console.log('Dropping username_1 index...');
                await collection.dropIndex('username_1');
                console.log('Index username_1 dropped successfully.');
            } else {
                console.log('Index username_1 not found.');
            }
        } catch (err) {
            // Collection might not exist yet if clean db
            console.log("Could not list indexes, maybe collection doesn't exist yet?", err.message);
        }

        await mongoose.disconnect();
        console.log('Done');
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
};

fixIndex();
