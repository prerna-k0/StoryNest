import mongoose from "mongoose";

const connectDB = async () => {
    try {
        mongoose.connection.on('connected', () => console.log("Database Connected"));

        const atlasUri = process.env.MONGODB_URI ? `${process.env.MONGODB_URI}/storynest` : null;
        const localUri = 'mongodb://127.0.0.1:27017/storynest';

        if (atlasUri) {
            try {
                await mongoose.connect(atlasUri, { serverSelectionTimeoutMS: 5000 });
                return;
            } catch (atlasError) {
                console.log("Atlas connection unavailable, falling back to local MongoDB:", atlasError.message);
            }
        }

        await mongoose.connect(localUri);
    } catch (error) {
        console.log("Database connection error:", error.message);
    }
}

export default connectDB;
