const express = require("express");
const conncetions = require("./MongoDB/Config");
const router = require("./Routes/userRouter");

const app = express()


conncetions()

app.use(express.json())
app.use("/auth", router)



app.listen(8000, () => {
    console.log("The server is running successfully......");

})
