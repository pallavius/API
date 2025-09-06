const mongoose = require('mongoose');
const connectDB = async () => {
    try {
        const connection = await mongoose.connect('mongodb+srv://contactmanageruser:aj65AGfE9lAlWjYY@contact-manager-cluster.nkuelxi.mongodb.net/contactmanager-api?retryWrites=true&w=majority&appName=contact-manager-cluster');

        console.log("Mongodb connected ${connection.connection.host }");
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
    }
    module.exports = connectDB;