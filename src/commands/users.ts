import {  setUser } from "../config";
import { createUser, getUser, getUsers } from "../lib/db/queries/users";

export async function handlerLogin(cmdName: string, ...args: string[]){
    if(args.length !== 1){
        throw new Error(`usage: ${cmdName} <name>`)
    }
    const username: string = args[0]
    const userCheck = await getUser(username)
    if(!userCheck){
        throw new Error("User doesnt exist")
    }
    setUser(username);
    console.log("User has been set")
}

export async function handlerRegister(cmdName: string, ...args: string[]){
    if(args.length !== 1){
        throw new Error(`usage:${cmdName} <name>`)
    }
    const username:string = args[0]
    const existingUser = await getUser(username)
    if(existingUser){
        throw new Error('User already exists')
    }
    const user = await createUser(args[0]);
    setUser(user.name)
    console.log("User was created", user)
     
}

