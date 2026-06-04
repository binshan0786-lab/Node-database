const Usermodel = require("../Models/Users")
const argon2 = require("argon2")
const jwt = require("jsonwebtoken")

const SecretKey = "Binshan"


const CreateUser = async (req, res) => {
  console.log("req.body :", req.body);
  const { Name, Email, Password } = req.body;

  const UserExist = await Usermodel.findOne({ Email, Name });
  console.log("UserExist :", UserExist);
  if (UserExist) {
    return res.status(400).json({ massege: "user already existed...." })
  }
  try {
    const hashedPassword = await argon2.hash(Password);

    const useDetails = await Usermodel.create({
      Name, Email, Password: hashedPassword
    })
    res.json({ data: useDetails, message: "successfully created..." })
  } catch (error) {
    console.error("Error creating user:", error);
    res.status(500).json({ message: error.message });
  }
  console.log("UserExist :", UserExist);

}


const getuser = async (req, res) => {
  const fetchapi = await Usermodel.find()

  res.json(fetchapi)
}


// const getUserByID = async (req,res) => {
//   const id = req.params.id

//   const fetchUserr = await Usermodel.findById(id)
//   res.json({data:fetchUserr,sajid:"succesfuly fetcehed"})

// }

const getUserID = async (req, res) => {
  const userID = req.params.id

  const fetchUserrr = await Usermodel.findById(userID)
  res.json(fetchUserrr)
}



const deleteUser = async (req, res) => {
  const deleteID = req.params.id

  const deleteUserr = await Usermodel.findByIdAndDelete(deleteID)
  res.json({ data: deleteUserr, massege: "successfully deleted..." })

}

const updateUser = async (req, res) => {

  const { Name, Email, Password } = req.body;
  const updatedID = await Usermodel.findByIdAndUpdate(req.params.id, { Name, Email, Password }, { new: true })
  res.json({ data: updatedID, massege: "successfully updated..." })
}

console.log("updated:", updateUser);








const Login = async (req, res) => {
  try {
    const { Email, Password } = req.body;

    const User = await Usermodel.findOne({ Email })

    // console.log("user :",User);


    if (!User) {
      return res.status(400).json({ massege: "invalid email...." })
    }


    const B = await argon2.verify(User.Password, Password)

    // console.log("b :",B);


    if (!B) {
      return res.status(400).json({ massege: "invalid password...." })
    }

    const token = jwt.sign({ userID: User._id },

      SecretKey,

      { expiresIn: "1h" })

    res.json({ token: token, userId: User._id })

  } catch (error) {
    console.error("Login error".error);
    res.status(500).json({ massege: "login failed......" })

  }

}





// const uploadProfilePhoto = async (req, res) => {
//   try {
//     if (!req.file) {
//       return res.status(400).json({ massege: "No file upload" });
//     }

//     const user = await Usermodel.findByIdAndUpdate(req.user.userID, { ProfilePhoto : `/uploads/profiles/${req.file.filename}` })
//   } catch (error) {
//     res.status(400).json({ massege: "not updated..." })
//   }
// }



// const uploadProfilePhoto = async (req, res) => {
//   try {
//     if (!req.file) {
//       return res.status(400).json({ massege: "No file upload" });
//     }

//     const user = await Usermodel.findByIdAndUpdate(req.params.id, { ProfilePhoto : `uploads/profiles/${req.file.filename}` },{ new: true })
//   } catch (error) {
//     res.status(400).json({ massege: "not updated..." })
//   }
// }




const uploadProfilePhoto = async (req, res) => {
  console.log("req.file :", req.file);
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const updatedUser = await Usermodel.findByIdAndUpdate(
      req.params.id,
      { ProfilePhoto: `/uploads/profiles/${req.file.filename}` },
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      message: "Profile photo uploaded successfully",
      user: updatedUser,
    });

  } catch (error) {
    res.status(500).json({
      message: "Upload failed",
      error: error.message,
    });
  }
};





module.exports = { CreateUser, getuser, getUserID, deleteUser, updateUser, Login, uploadProfilePhoto }













// const uploadProfilePhoto = async (req, res) => {
//   try {
//     if (!req.file) {
//       return res.status(400).json({ message: "No file uploaded" });
//     }

//     const user = await Usermodel.findByIdAndUpdate(
//       req.user.userID,
//       {
//         ProfilePhoto: `/uploads/profiles/${req.file.filename}`
//       },
//       { new: true }
//     );

//     if (!user) {
//       return res.status(404).json({ message: "User not found" });
//     }
//     res.status(200).json({
//       message: "Profile photo updated successfully",
//       user
//     });

//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Something went wrong" });
//   }
// };


