const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({

    destination: function (req, file, cb) {
        console.log('Multer Destination req.body:', req.body);
        console.log('Processing file:', file.originalname);


        cb(null, "uploads/profiles");
        console.log('Multer destination set to uploads/profiles');
    },


    filename: function (req, file, cb) {
        console.log('Generating filename for:', file.filename);

        // const uniquename = `binshan.jpg`;
        cb(null, Date.now() + "-" + file.originalname);
        console.log('Generated filename:', Date.now() + "-" + file.originalname);
    }
}
);

const upload = multer({
    storage: storage,
});
console.log("Multer configuration set up successfully.");

module.exports = upload;