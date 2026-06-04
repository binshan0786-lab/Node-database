const mongoose = require("mongoose")

const UserSchema = mongoose.Schema({
    Name: { type: String },
    Email: { type: String },
    Password: { type: String },
    ProfilePhoto: { type: String, default: " " },


});
const Usermodel = mongoose.model('user', UserSchema)

module.exports = Usermodel;  