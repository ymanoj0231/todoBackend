const mongoose = require("mongoose");

async function connect() {
    try {
        console.log("connecting to mongodb")
        await mongoose.connect(`mongodb+srv://manojkumaryanamala641_db_user:${encodeURIComponent("Yanamala@2001")}@cluster0.wpkh4cx.mongodb.net/todoDb`)
        console.log("connection successful");
    } catch (error) {
        console.log("===error connecting mongodb===", error)
    }

}

connect();