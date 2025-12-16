import { unfollowFeed } from "src/lib/db/queries/unfollow";
import { User } from "src/lib/db/schema";

export async function handlerUnfollow(cmdName: string, user: User, ...args:string[]){
    if (args.length !== 1){
        throw new Error(`usage: ${cmdName} <feed_url>`)
    }
    const feedUrl = args[0]
    await unfollowFeed(user.id, feedUrl)

}