const mongoose = require('mongoose');
const dns = require('dns')
const connectDB = async () => {
    try {
        dns.setServers(["1.1.1.1", "8.8.8.8"]);

        const mongoURI = `${process.env.MONGODB_URI}product_db`;

        const conn = await mongoose.connect(mongoURI);

        console.log(`MongoDB Connected: ${conn.connection.host}`.bgGreen);
        return conn;
    } catch (error) {
        console.error("Error connectionnmongodb: ",error);
        process.exit(1);
    }
};

module.exports = connectDB;