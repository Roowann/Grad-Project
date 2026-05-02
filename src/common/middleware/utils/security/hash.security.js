import { hashSync, compareSync } from "bcrypt";

export const hash = ({plainText,salt_rounds = process.env.SALT_ROUNDS} = {}) => {
    return hashSync(plainText, Number(salt_rounds))
}

export const Compare = ({plainText,cipherText} = {}) =>{
    return compareSync(plainText,cipherText)
}