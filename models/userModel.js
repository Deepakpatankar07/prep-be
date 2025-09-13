import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: [true, "username is required"],
            minlength:[2, "username must be at least 2 characters long"]
        },
        email: {
            type: String,
            required: [true, "email is required"],
            unique: true,
            trim: true,
        },
        password: {
            type: String,
            required: [true, "password is required"],
            minlength:[8, "password must be at least 8 characters long"]
        },
    },
    {
        timestamps: true
    }
)


export default mongoose.model("User", userSchema)