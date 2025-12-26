import { CommandsRegistry, registerCommand, runCommand } from "./commands/command";
import {  handlerLogin, handlerRegister,  } from "./commands/users";
import { handlerReset } from "./commands/reset";
import { handlerGetUsers } from "./lib/db/queries/users";
import { handlerAgg } from "./commands/aggregate";
import { handlerAddFeed, handlerListFeeds } from "./commands/feeds";
import { handlerFollow, handlerListFollows } from "./commands/follow";
import { middlewareLoggedIn } from "./middleware";
import { handlerUnfollow } from "./commands/unfollow";
import { handlerBrowse } from "./commands/browse";

 
async function main() {
 const args = process.argv.slice(2);
 if (args.length < 1 ) {
    console.log("usage: cli <command> [args...]");
    process.exit(1);
  }
  
  const cmdName = args[0];
  const cmdArgs = args.slice(1);
  const registry: CommandsRegistry = {};
  registerCommand(registry, "login", handlerLogin);
  registerCommand(registry, "register", handlerRegister)
  registerCommand(registry, "reset", handlerReset)
  registerCommand(registry, "users", handlerGetUsers)
  registerCommand(registry, "agg", handlerAgg)
  registerCommand(registry, "addfeed", middlewareLoggedIn(handlerAddFeed))
  registerCommand(registry, "feeds", handlerListFeeds)
  registerCommand(registry, "follow", middlewareLoggedIn(handlerFollow))
  registerCommand(registry, "following", middlewareLoggedIn(handlerListFollows))
  registerCommand(registry, "unfollow", middlewareLoggedIn(handlerUnfollow))
  registerCommand(registry, "browse", middlewareLoggedIn(handlerBrowse))
  try {
    await runCommand(registry, cmdName, ...cmdArgs);
  } catch (err) {
    if (err instanceof Error) {
      console.error(`Error running command ${cmdName}: ${err.message}`);
    }else {
     console.error(`Error running command ${cmdName}: ${err}`);
    
    }
    process.exit(1);
  }
  process.exit(0);
}

main();
