import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const userSchema = new Schema({
    Username: { type: String, unique: true },
    Password: String
})

const contentSchema = new Schema({
    type: String,
    tag: [{ type: mongoose.Types.ObjectId, ref: 'Tag' }],
    link: String,
    title: String,
    userId: { type: mongoose.Types.ObjectId, ref: 'User' }
})

const linkSchema = new Schema({
    hash: String,
    userId: { type: mongoose.Types.ObjectId, ref: 'User' }
})

const TagSchema = new Schema({
    title: String,
    userId: { type: mongoose.Types.ObjectId, ref: 'Content' }
})