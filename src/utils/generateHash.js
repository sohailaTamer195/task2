import bcrypt from "bcrypt";
import { env } from "../../config/env.service.js";

export const generateHash = async (plainText) => {
    console.log(typeof (env.salt),"from generate hash service");
let encryptedData = await bcrypt.hash(plainText,+ env.salt);
return encryptedData;

}
export const compareHash = async (plainText, cypherText) => {
let isMatched = await bcrypt.compare(plainText, cypherText);
return isMatched;
}