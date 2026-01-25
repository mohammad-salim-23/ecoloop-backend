import { NextFunction, Request, Response } from "express";
import { TUserRole } from "../modules/user/user.interface.js";
import catchAsync from "../utils/catchAsync.js";
import { User } from "../modules/user/user.model.js";
import { StatusCodes } from "http-status-codes";
import AppError from "../errors/AppError.js";
import jwt, { JwtPayload } from "jsonwebtoken";
import config from "../config/index.js";

const auth = (...requiredRoles: TUserRole[]) => {
  return catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    let token = req.headers.authorization;

    // 1. checking token existence
    if (!token) {
      throw new AppError(
        StatusCodes.UNAUTHORIZED,
        'আপনি এই রিসোর্স ব্যবহারের জন্য অনুমোদিত নন!'
      );
    }

    // remove bearer prefix
    if (token.startsWith("Bearer ")) {
      token = token.split(" ")[1];
    }

    // 2. JWT token verify
    let decoded: JwtPayload;
    try {
      decoded = jwt.verify(
        token as string,// as string: because token can be string | undefined , if we are sure that it is string then we can use as string
        config.jwt_access_secret as string
      ) as JwtPayload;
    } catch (error) {
      throw new AppError(StatusCodes.UNAUTHORIZED, 'টোকেনটি ইনভ্যালিড বা মেয়াদোত্তীর্ণ');
    }

    const { role, userEmail } = decoded;

    //  check user existence
    const user = await User.isUserExistsByEmail(userEmail);
    if (!user) {
      throw new AppError(StatusCodes.NOT_FOUND, 'এই ইউজারটির কোনো অস্তিত্ব নেই');
    }

    // 4. check if user is blocked
    if (user.isBlocked) {
      throw new AppError(StatusCodes.FORBIDDEN, 'আপনার অ্যাকাউন্টটি ব্লক করা হয়েছে। অ্যাডমিনের সাথে যোগাযোগ করুন');
    }

    // 5. check user role authorization
    if (requiredRoles.length && !requiredRoles.includes(role as TUserRole)) {
      throw new AppError(
        StatusCodes.UNAUTHORIZED,
        'আপনার এই কাজটি করার অনুমতি নেই'
      );
    }

    // attach user to request object
    req.user = decoded as JwtPayload;
    next();
  });
};

export default auth;