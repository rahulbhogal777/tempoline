import { userCreate } from "./user.respo.js";


class UserController{
    async signIn(req, res, next) {

        try {
            const newUser = req.body;
            const createUser = await userCreate(newUser);
            if (createUser) {
              res.status(201).json({ success: true, user: createUser });
            } else {
                next(err);
            }
        } catch(err) {
            next(err);
        }
        
        
    }
}