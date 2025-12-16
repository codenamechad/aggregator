import { UserCommandHandler } from "./commands/command"
import { readConfig } from "./config"
import { getUser } from "./lib/db/queries/users"

export function middlewareLoggedIn(handler: UserCommandHandler){
    return async function (cmdName: string, ...args: string[]) {
        const cfg = readConfig()
        const username = cfg.currentUserName
        if(!username){
            throw new Error('No user currently logged in')
        }
        const user = await getUser(username)
        if(!user){
            throw new Error(`User: ${username} not found`)
        }
        return handler(cmdName, user, ...args)
    }
}
