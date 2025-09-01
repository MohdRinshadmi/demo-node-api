import mongoose from "mongoose";

const connectDB = async () => { // Connect to MongoDB
    try { // Try to connect
        const MONGO_URL = process.env.MONGO_URL; // Get MongoDB URL from environment variables
        await mongoose.connect(MONGO_URL) // Connect to MongoDB
        console.log("MongoDB connected"); // Log successful connection

    } catch (error) {
        console.error("MongoDB connection error:", error); // Log connection error
        process.exit(1); // Exit process with failure
    }
}

export default connectDB; // Export the connectDB function