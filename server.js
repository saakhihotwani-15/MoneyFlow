require('dotenv').config();
const app = require('./src/app');
const connectDB = require('./src/config/db');

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`\n🚀 MoneyFlow server running at http://localhost:${PORT}`);
        console.log(`   Mode : ${process.env.NODE_ENV}`);
        console.log(`   DB   : ${process.env.MONGODB_URI}\n`);
    });
}).catch(err => {
    console.error('❌ Failed to connect to MongoDB:', err.message);
    process.exit(1);
});
