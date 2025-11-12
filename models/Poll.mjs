import mongoose from "mongoose";

const PollSchema = new mongoose.Schema({
    question: {
        type: String,
        required: true,
        unique: true
    },
    options: {
        type: [String],
        required: true
    },
    votes: {
        type: [{
            option: String,
            count: Number
        }],
        default: []
    }
});

export default mongoose.model("poll", PollSchema);
