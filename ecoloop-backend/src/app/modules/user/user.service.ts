import { StatusCodes } from "http-status-codes";

import { JwtPayload } from "jsonwebtoken";
import { TLoginUser, TRegisterUser } from "./user.interface.js";
import config from "../../config/index.js";
import { User } from "./user.model.js";
import AppError from "../../errors/AppError.js";
import bcrypt from "bcrypt";
import { createToken } from "./user.util.js";
const registerUser = async (payload: TRegisterUser) => {
  // password hash
  const hashedPassword = await bcrypt.hash(payload.password, Number(config.bcrypt_salt_round));
  
  const result = await User.create({
    ...payload,
    password: hashedPassword,
    coins: payload.role === 'user' ? 0 : 50, // উদাহরণ: কালেক্টরদের শুরুতে কিছু কয়েন দেওয়া
    activePostCount: 0
  });
  return result;
};

const loginUser = async (payload: TLoginUser) => {
  // check user is exist 
  const user = await User.findOne({ email: payload.email }).select('+password');
  
  if (!user) {
    throw new AppError(StatusCodes.NOT_FOUND, 'এই ইমেইলে কোনো ইউজার পাওয়া যায়নি');
  }

  if (user.isBlocked) {
    throw new AppError(StatusCodes.FORBIDDEN, 'আপনার অ্যাকাউন্টটি ব্লক করা হয়েছে');
  }

  // পাসওয়ার্ড চেক
  const isMatched = await User.isPasswordMatched(payload.password, user.password);
  if (!isMatched) {
    throw new AppError(StatusCodes.FORBIDDEN, 'পাসওয়ার্ড সঠিক নয়');
  }

  const jwtPayload = {
    userId: user._id,
    name: user.name,
    userEmail: user.email,
    role: user.role,
  };

  const accessToken = createToken(
    jwtPayload,
    config.jwt_access_secret as string,
    config.jwt_access_expires_in as string
  );

  return { accessToken };
};

const getAllUser = async () => {
  return await User.find();
};

const updateUserStatus = async (id: string, isBlocked: boolean) => {
  const user = await User.findByIdAndUpdate(
    id,
    { isBlocked },
    { new: true }
  );
  if (!user) {
    throw new AppError(StatusCodes.NOT_FOUND, 'ইউজার পাওয়া যায়নি');
  }
  return user;
};

export const AuthServices = {
  registerUser,
  loginUser,
  getAllUser,
  updateUserStatus
};