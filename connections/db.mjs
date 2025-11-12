import mongoose from "mongoose";

const connectDB = (uri) => {
    try {
        mongoose.connect(uri, {
            useNewUrlParser: true,
        });
        console.log("DB connected");
    } catch (error) {
        console.log(error);

    }
}

export default connectDB;