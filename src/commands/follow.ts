;
import { getFeedByUrl } from "src/lib/db/queries/feeds";
import { createFeedFollow, getFeedFollowsForUser } from "src/lib/db/queries/feed-follows";
import { User } from "src/lib/db/schema";



export async function handlerFollow(cmdName: string, user: User , ...args: string[]){
    if(args.length != 1){
        throw new Error(`usage: ${cmdName} <feed_url>`)
    }
    const feedUrl = args[0]

    const feed = await getFeedByUrl(feedUrl)
    if(!feed){
        throw new Error(`Feed not found: ${feedUrl}`)
    }
    const newFeedFollow = await createFeedFollow(user.id, feed.id)
    console.log("Feed follow created:");
    console.log("* User:          %s", newFeedFollow.userName);
    console.log("* Feed:          %s", newFeedFollow.feedName);
}

export async function handlerListFollows(cmdName: string, user: User, ...args: string[]) {

    if(args.length !== 0){
        throw new Error(`usage: ${cmdName}`)
    }
    
    const feedFollows = await getFeedFollowsForUser(user.id)
    if(feedFollows.length === 0){
        console.log('User doesnt follow any feeds currently')
        return
    }
    for (const ff of feedFollows){
        console.log(ff.feedName)
    }

}