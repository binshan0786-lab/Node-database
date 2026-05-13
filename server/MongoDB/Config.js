const mongoose = require("mongoose")

const uri = "mongodb://binshan0786_db_user:aeVsizniVuDI8Run@ac-ptatb8w-shard-00-00.kem7hqa.mongodb.net:27017,ac-ptatb8w-shard-00-01.kem7hqa.mongodb.net:27017,ac-ptatb8w-shard-00-02.kem7hqa.mongodb.net:27017/?ssl=true&replicaSet=atlas-1nhymu-shard-0&authSource=admin&appName=Cluster0"

const conncetions = async () => {

    try {
        const connect = await mongoose.connect(uri)
        console.log("Database succesesfully connected.......");
    } catch (error) {
        console.log(error);

    }

}



module.exports = conncetions

