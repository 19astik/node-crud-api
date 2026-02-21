import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
    },
    lastName: {
        type: String,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    gender: {
        type: String,
    },
    job: {
        type: String,
    },
    },
    { timestamps: true }
);
const User = mongoose.model("user", userSchema);

export default User;