import { User } from "../model/userModel.js";
import bcrypt from "bcryptjs";
import { cookieOptions, generateTOken } from "../utils/generate.token.js";
import { deleteMedia, uploadMedia } from "../utils/cloudinary.js";
import { response } from "express";




export const SignUp = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Validation error
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        errorType: "VALIDATION_ERROR",
        message: "All fields are required.",
      });
    }

    // Check existing user
    const user = await User.findOne({ email });

    if (user) {
      return res.status(409).json({
        success: false,
        errorType: "CONFLICT_ERROR",
        message: "Email already exists.",
      });
    }

    const hashedPass = await bcrypt.hash(password, 10);

    await User.create({
      name,
      email,
      password: hashedPass,
      role,
    });

    return res.status(201).json({
      success: true,
      message: "User created successfully.",
    });

  } catch (error) {
    console.error("Signup error:", error);

    // Database connection errors
    if (
      error.name === "MongoServerSelectionError" ||
      error.name === "MongoNetworkError" ||
      error.name === "MongooseServerSelectionError"
    ) {
      return res.status(503).json({
        success: false,
        errorType: "DATABASE_ERROR",
        message: "Database is currently unavailable.",
      });
    }

    // Mongoose validation errors
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        errorType: "VALIDATION_ERROR",
        message: "Invalid user information.",
      });
    }

    // Duplicate key error (MongoDB)
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        errorType: "CONFLICT_ERROR",
        message: "Email already exists.",
      });
    }

    // Unexpected server error
    return res.status(500).json({
      success: false,
      errorType: "SERVER_ERROR",
      message: "Something went wrong. Please try again later.",
    });
  }
};




export const LogIn = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        errorType: "VALIDATION_ERROR",
        message: "Email and password are required.",
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        success: false,
        errorType: "AUTHENTICATION_ERROR",
        message: "Invalid email or password.",
      });
    }

    const checkPassword = await bcrypt.compare(
      password,
      user.password
    );

    if (!checkPassword) {
      return res.status(401).json({
        success: false,
        errorType: "AUTHENTICATION_ERROR",
        message: "Invalid email or password.",
      });
    }

    return generateTOken(
      res,
      user,
      `Welcome back ${user.name}`
    );

  } catch (error) {
    console.error("Login error:", error);

    if (
      error.name === "MongoServerSelectionError" ||
      error.name === "MongoNetworkError" ||
      error.name === "MongooseServerSelectionError"
    ) {
      return res.status(503).json({
        success: false,
        errorType: "DATABASE_ERROR",
        message: "Database is currently unavailable.",
      });
    }

    return res.status(500).json({
      success: false,
      errorType: "SERVER_ERROR",
      message: "Something went wrong. Please try again later.",
    });
  }
};

// export const LogOut = (req, res) => {
//   try {
//     return res.status(201).cookie("token", "", { maxAge: 0 }).json({
//       message: "logged out successfully",
//       success: true,
//     });
//   } catch (error) {
//     console.log("error occured in logging out : ", error);
//     return res.status(500).json({
//       success: false,
//       message: "logging out failed",
//     });
//   }
// };



export const LogOut = (req, res) => {
  try {
    return res
      .clearCookie("token", cookieOptions)
      .status(200)
      .json({
        message: "Logged out successfully",
        success: true,
      });
  } catch (error) {
    console.log("Error occurred in logging out:", error);

    return res.status(500).json({
      success: false,
      message: "Logging out failed",
    });
  }
};




export const getUserProfile = async (req, res) => {
  try {
    const userId = req.id;
    const user = await User.findById(userId).select("-password");
    if (!user) {
      return res.status(404).json({
        message: "user not found",
        success: false,
      });
    }
    return res.status(200).json({
      success: true,
      user: user,
    });
  } catch (error) {
    console.log("error occured in gettin user profile : ", error);
    return res.status(500).json({
      success: false,
      message: "getting user profile failed",
    });
  }
};

// export const updateProfile = async (req, res) => {
//   try {
//     const userId = req.id;
//     const {name}  = req.body;
//     const profilePhoto = req.file;

//     const user = await User.findById(userId);

//     if (!user) {
//       return res.status(404).json({
//         message: "user not found",
//         success: false,
//       });
//     }

//     let photoUrl = user.photoUrl;

//     if (profilePhoto) {
//       if (user.photoUrl) {
//         const publicId = user.photoUrl.split("/").pop().split(".")[0];
//         await deleteMedia(publicId);
//       }
//       console.log("REQ.FILE:", req.file);
//       const filePath = profilePhoto.path.replace(/\\/g, "/");

//       const cloudResponse = await uploadMedia(filePath);
//       // const cloudResponse = await uploadMedia(profilePhoto.path);

//       if (!cloudResponse) {
//         return res.status(500).json({
//           success: false,
//           message: "Image upload failed",
//         });
//       }

//       photoUrl = cloudResponse.secure_url;
//     }

//     const updatedUser = await User.findByIdAndUpdate(
//   userId,
//   { name, photoUrl },
//   { returnDocument: "after" } 
// ).select("-password");

//     return res.status(200).json({
//       success: true,
//       user: updatedUser,
//       message: "user updated successfully",
//     });
//   } catch (error) {
//     console.log("error in updating profile:", error);
//     return res.status(500).json({
//       success: false,
//       message: "updation of profile failed",
//     });
//   }
// };

// export const updateProfile =async (req, res) => {
//   try {
//     const userId = req.id
//     const {name} = req.body
//     const profilePhoto = req.file

//     const user = await User.findById(userId)

//     if (!user) {
//       return res.status(404).json({
//         message:"user not found",
//         success:false
//       })

//     }
//     if (user.photoUrl) {
//       const publicId = user.photoUrl.split("/").pop().split(".")[0] // extracting public id
//       deleteMedia(publicId)

//     }
//     const cloudResponse = await uploadMedia(profilePhoto.path)
//     const photoUrl = cloudResponse.secure_url

//     const updatedData = {name, photoUrl}
//     const updatedUser = await User.findByIdAndUpdate(userId,updatedData,{new:true}).select("-password")
//     return res.status(200).json({
//       success:true,
//       user:updatedUser,
//       message:"user updated successfully"
//     })

//   } catch (error) {
//      console.log("error occured in gettin user profile : ", error);
//     return res.status(500).json({
//       success: false,
//       message: "updation of profile failed"
//   })
//   }

// }











export const updateProfile = async (req, res) => {
  try {
    const userId = req.id;
    const { name } = req.body;
    const profilePhoto = req.file;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const updatedFields = {};

    // Update name if provided
    if (name !== undefined) {
      if (!name.trim()) {
        return res.status(400).json({
          success: false,
          message: "Name cannot be empty",
        });
      }

      updatedFields.name = name.trim();
    }

    // Upload new profile photo using Multer memoryStorage
    if (profilePhoto) {
      const cloudResponse = await uploadMedia(profilePhoto);

      if (!cloudResponse?.secure_url) {
        return res.status(500).json({
          success: false,
          message: "Profile photo upload failed",
        });
      }

      updatedFields.photoUrl = cloudResponse.secure_url;

      // Delete old profile photo after successful new upload
      if (user.photoUrl) {
        try {
          const publicId = user.photoUrl
            .split("/")
            .pop()
            .split(".")[0];

          await deleteMedia(publicId);
        } catch (deleteError) {
          console.log(
            "Old profile photo deletion failed:",
            deleteError
          );
        }
      }
    }

    // Update user in MongoDB
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $set: updatedFields },
      {
        new: true,
        runValidators: true,
      }
    ).select("-password");

    return res.status(200).json({
      success: true,
      user: updatedUser,
      message: "Profile updated successfully",
    });

  } catch (error) {
    console.log("Error in updating profile:", error);

    return res.status(500).json({
      success: false,
      message: "Profile update failed",
    });
  }
};
