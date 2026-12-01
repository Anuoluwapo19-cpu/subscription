import mongoose from 'mongoose';

const userSchema = new mongoose.Schema( {
        name: {
            type: String,
            required: [true, 'User Name is required'],
            trim: true,
            minLength: 2,
            maxLength: 50,

        },
        email: {
            type: String,
            required: true,
            trim: true,
            unique: true,
            lowercase: true,
            match: [/.+@.+\..+/, /.+$/, 'Please enter a valid email'],
        },
        password: {
            type: String,
            required: [true, 'User Password is required'],
            minlength: 6,
        }
    },
    { timestamps: true }
);

const User = mongoose.model('User', userSchema);
export default User;

