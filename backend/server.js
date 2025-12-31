const express = require("express");
const app = express();
const mongoose = require("mongoose")
const Port = 3000
const User = require("./models/config")

app.use(express.json());

const connect = async () => {
    try {
        await mongoose.connect("mongodb+srv://elsamba:Ahmedd670Data@users.iyb0zvn.mongodb.net/Users?retryWrites=true&w=majority");
        console.log("connected sussfully");
        app.listen(Port, () => {
            console.log(`Server Start in port ${Port} http://localhost:${Port}`);
        });
    } catch (err) {
        console.log("failed to connect", err);
    }
}

app.post("/register", async (req, res) => {
    const { fullname, username, email, password, yCode, cCode, yNumber, pNumber, uType } = req.body;

    if (!fullname || !username || !email || !password || !yCode || !cCode || !yNumber || !pNumber || !uType) {
        return res.status(400).json({ message: "Please fill all items" });
    }

    try {
        const newUser = new User({ fullname, username, email, password, yCode, cCode, yNumber, pNumber, uType });
        await newUser.save();
        return res.json({ message: "User saved successfully" });
    } catch (error) {
        return res.status(500).json({ message: "Database error", error });
    }
});

app.get("/login", async (req, res) => {
    const { email } = req.query;

    if (!email) {
        return res.status(400).json({ message: "email is required" })
    }

    const user = await User.findOne({ email })

    if(!user){
        return res.status(404).json({message: "user Not Found"})
    }

    console.log(user)
    return res.json(user);
})

connect();