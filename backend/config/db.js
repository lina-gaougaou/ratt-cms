const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/festiva_db', {
            serverSelectionTimeoutMS: 5000 // Timeout faster
        });
        console.log(`Base de données connectée : ${conn.connection.host}`);
        return true;
    } catch (error) {
        console.error(`Erreur de connexion à la base de données : ${error.message}`);
        console.log('Mode dégradé : Utilisation des données mockées.');
        return false;
    }
};

module.exports = connectDB;