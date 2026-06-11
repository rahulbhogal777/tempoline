import mongoose from "mongoose";

export const connectToMongoDB = () => {
    try {
        mongoose.connect(`${process.env.DB_URL}tempoline`);
        console.log("Connection Established with MongoDb");
    } catch (err) {
        console.log(err);
    }
}

