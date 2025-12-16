import { createFeed, getFeeds, getUserById } from "src/lib/db/queries/feeds";
import { Feed, User } from "src/lib/db/schema";
import { createFeedFollow } from "src/lib/db/queries/feed-follows";



export async function handlerAddFeed(cmdName: string, user: User, ...args: string[]){
    if(args.length !== 2){
        throw new Error(`usage: ${cmdName} <feed_name> <url>`)
    }
    const feedName = args[0]
    const url = args[1]
   
    
    const userFeed = await createFeed(feedName, url, user.id)
    if(!userFeed){
        throw new Error('Failed to create feed')
    }

    const feedFollow = await createFeedFollow(user.id, userFeed.id)
     console.log("Feed follow created:");
    console.log("* User:          %s", user.name);
    console.log("* Feed:          %s", feedFollow.feedName);

    
        console.log('Feed created successfully:')
        printFeed(userFeed, user)
   
}


export async function handlerListFeeds(cmdName: string){
    const feeds = await getFeeds()
    for (const feed of feeds){
        const user = await getUserById(feed.userId)
        if(!user){
           throw new Error('user not found')
        }
        printFeed(feed, user)
    }

}

export function printFeed(feed: Feed, user: User): void{
    console.log(`* ID:            ${feed.id}`);
console.log(`* Created:       ${feed.createdAt}`);
console.log(`* Updated:       ${feed.updatedAt}`);
console.log(`* name:          ${feed.name}`);
console.log(`* URL:           ${feed.url}`);
console.log(`* User:          ${user.name}`);
}