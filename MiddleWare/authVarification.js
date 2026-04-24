const jwt = require('jsonwebtoken');
const Usermodel = require('../Models/Users');
const SecretKey = "Binshan"


const varification = (req, res, next) => {

    const authHeader = req.headers.authorization;

    // console.log("header:", authHeader);

    if (!authHeader) {
        return res.status(403).json({ massege: "token requied...." })
    }

    const Token = authHeader.split(" ")[1];

    // console.log("massege:",Token);


    try {
        const decode = jwt.verify(Token, SecretKey);
        req.user = decode
        next();
    } catch (error) {
        res.status(401).json({ massege: "Invalid" });
    }

    // console.log("varify:", varification);

}



module.exports = { varification };

