const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = mongoose.Schema({
    full_name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    facebook_id: {
        type: String,
    },
    password: {
        type: String,
    },
    avatar: {
        type: String,
    },
    provider: {
        type: String,
        enum: ['local', 'google', 'facebook'],
        default: 'local',
    },
    phone: {
        type: String,
    },
    city: {
        type: String,
    },
    country: {
        type: String,
    },
    bio: {
        type: String,
    },
    addresses: [{
        id: { type: String, required: true },
        type: { type: String, default: 'Home' },
        name: { type: String, required: true },
        phone: { type: String, required: true },
        detail: { type: String, required: true },
        isDefault: { type: Boolean, default: false }
    }],
}, {
    timestamps: true,
});

userSchema.pre('save', async function () {
    if (!this.isModified('password')) {
        return;
    }

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.comparePassword = async function (candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.model('User', userSchema);

module.exports = User;