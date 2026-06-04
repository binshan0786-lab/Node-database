const jwt = require('jsonwebtoken');
const Usermodel = require('../Models/Users');
const SecretKey = "Binshan"


const varification = (req, res, next) => {
    console.log("req.headers :", req.headers);
    const authHeader = req.headers.authorization;
    console.log("authHeader :", authHeader);
    // console.log("header:", authHeader);

    if (!authHeader) {
        return res.status(403).json({ massege: "token requied...." })
    }
    console.log("authHeader :", authHeader);

    const Token = authHeader.split(" ")[1];

    console.log("massege:", Token);


    try {
        console.log("Token :", Token);
        const decode = jwt.verify(Token, SecretKey);
        req.user = decode
        next();
    } catch (error) {
        console.error("Token verification error:", error);
        res.status(401).json({ massege: "Invalid" });
    }

    // console.log("varify:", varification);

}



module.exports = { varification };

