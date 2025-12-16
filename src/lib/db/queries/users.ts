
import { users } from "../schema";
import { eq } from "drizzle-orm";
import { db } from "..";
import { firstOrUndefined } from "../utils";
import { readConfig } from "src/config";

export async function createUser(name: string) {
  const [result] = await db.insert(users).values({ name: name }).returning();
  return result;
}

export async function getUser(name: string){
    const result = await db.select().from(users).where(eq(users.name, name))
    return firstOrUndefined(result)
}

export async function deleteAllUsers() {
  await db.delete(users)
}

export async function getUsers() {
 
  const result = await db.select().from(users)
  return result
}

export async function handlerGetUsers(cmdName: string, ...args: string[]) {
    const currentCfg = readConfig();
    const currentUser = currentCfg.currentUserName
    const users = await getUsers()
    for (let user of users){
        let line = `* ${user.name}`
        if(currentUser===user.name){
            line = line + ' (current)'
        }
        console.log(line)
    }
}