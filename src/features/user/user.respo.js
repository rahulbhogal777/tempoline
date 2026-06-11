import { userModel } from "./user.model.js";



export const userCreate = async(newEntry) => {
    try {

        const newUser = await userModel.create(newEntry);
        
    } catch (err) {
        console.log(err);
    }
}