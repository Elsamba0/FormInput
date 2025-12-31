const mongoose = require("mongoose");
const schema = mongoose.Schema;

const UserSchema = new schema({
    fullname: {type: String, required: true},
    username: {type: String, required: true},
    email: {type: String, required: true},
    password: {type: String, required: true},
    yCode: {type: String, required: true},
    cCode: {type: String, required: true},
    yNumber: {type: String, required: true},
    pNumber: {type: String, required: true},
    uType: {type: String, required: true}
});

const User = mongoose.model("user", UserSchema);
module.exports = User;