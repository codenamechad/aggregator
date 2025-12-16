import { User } from "src/lib/db/schema";

export type CommandHandler = (cmdName: string, ...args: string[]) => Promise<void>;

export type UserCommandHandler = (
  cmdName: string,
  user: User,
  ...args: string[]
) => Promise<void>;

export type middlewareLoggedIn = (handler: UserCommandHandler) => CommandHandler;

export type CommandsRegistry = Record<string, CommandHandler>;


export async function registerCommand(registry: CommandsRegistry, cmdName: string, handler: CommandHandler){
    // This function registers a new handler function for a command name.
    registry[cmdName] = handler
}

export async function runCommand(registry: CommandsRegistry, cmdName: string, ...args: string[]){
   const handler = registry[cmdName]
    if(!handler){
        throw new Error("unknown command")
    }
    await handler(cmdName, ...args)

}

