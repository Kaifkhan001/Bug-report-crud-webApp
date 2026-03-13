import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI!;

if(!MONGODB_URI) throw new Error("Credentials missing for backend services.")

export async function connectDB(){
    console.log("Inside mongodb connection.");
    try {
        if(mongoose.connection.readyState >= 1){
            console.log("Already connected.");
        return;
    }
    await mongoose.connect(MONGODB_URI);
    console.log("Connected");
    } catch (error) {
         console.error("MongoDB connection error:", error);
         throw error;
    }
}