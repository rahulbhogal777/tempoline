import { ApplicationError } from "../../errorHanding/error.handling.js";
import { sendToekn } from "../../util/sendToken.js";
import { findUserByEmail, userCreate } from "./user.respo.js";

export default class UserController {
  async signIn(req, res, next) {
    try {
      const newUser = req.body;
      const createUser = await userCreate(newUser);
      if (createUser.success) {
        res.status(201).json({ success: true, user: createUser });
      } else {
        return next(
          new ApplicationError(
            createUser.error.msg,
            createUser.error.statusCode,
          ),
        );
      }
    } catch (err) {
      next(err);
    }
  }
    
    async logIn(req, res, next) {
        try {
            const { email, password } = req.body;
            if (!email || !password) {
                return next(new ApplicationError("Please enter email or password", 400));
            }
            const user = await findUserByEmail(email);
            if (!user.success) {
                return next(
                  new ApplicationError(user.error.msg, user.error.statusCode),
                );
            } 
            const checkPassword = await user.res.comparePassword(password);
            sendToekn(user.res, res, 200);
            
        } catch (err) {
            next(err);
        }
    }
}
