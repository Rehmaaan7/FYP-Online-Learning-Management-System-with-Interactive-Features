// import jwt from "jsonwebtoken";

// export const generateTOken = (res, user, message)=> {

//     const token = jwt.sign({userId:user._id},process.env.SECRET_KEY, {expiresIn:"24h"})

//     return res.status(200).cookie("token",token,{
//         httpOnly:true,
//         sameSite:"none",
//         secure:true,
//         maxAge:24*60*60*1000
//     }).json({
//         success:true,
//         message,
//         user
//     })

// }






















import jwt from "jsonwebtoken";

export const cookieOptions = {
  httpOnly: true,
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/",
};

export const generateTOken = (res, user, message) => {
  const token = jwt.sign(
    { userId: user._id },
    process.env.SECRET_KEY,
    { expiresIn: "24h" }
  );

  return res
    .status(200)
    .cookie("token", token, {
      ...cookieOptions,
      maxAge: 24 * 60 * 60 * 1000,
    })
    .json({
      success: true,
      message,
      user,
    });
};
