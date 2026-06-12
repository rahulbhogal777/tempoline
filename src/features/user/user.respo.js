import { ApplicationError } from "../../errorHanding/error.handling.js";
import { userModel } from "./user.model.js";

export const userCreate = async (newEntry) => {
  try {
    const newUser = await userModel.create(newEntry);

    return {
      success: true,
      res: newUser,
    };
  } catch (err) {
    return {
      success: false,
      error: { statusCode: 400, msg: err },
    };
  }
};

export const findUserByEmail = async (email) => {
    try {
        const user = await userModel.findOne({ email }).select("+password");
        if (!user) {
            return {
                success: false,
                error: {
                    statusCode: 400,
                    msg: "Invalid email."
                }
            }
        }
        return {
            success: true,
            res: user
        }

    } catch (err) {
        return { 
            success: false,
            error: {
                statusCode: 400,
                msg: err
            }
        }
    }
}