import { FeedFollow, feedFollows, feeds, users } from "../schema";
import { db } from "..";
import { eq, sql } from "drizzle-orm";
import { firstOrUndefined } from "../utils";

export async function createFeed(name: string, url: string, userId: string) {
  const [result] = await db.insert(feeds).values({ 
    name: name,
    url: url, 
    userId: userId,
}).returning();
  return result;
}

export async function getUserById(id: string){
 const result = await db.select().from(users).where(eq(users.id, id))
 return firstOrUndefined(result)
}

export async function getFeeds() {
    const result = await db.select().from(feeds)
    return result
}

export async function getFeedByUrl(url: string){
    const result = await db.select().from(feeds).where(eq(feeds.url, url))
    return firstOrUndefined(result)
}

export async function markFeedFetched(feedId: string){
   await db.update(feeds).set({
    lastFetchedAt: new Date()
  })
  .where(eq(feeds.id, feedId))
}

export async function getNextFeedToFetch(){
    const results = await db.execute(sql`select * from ${feeds} order by ${feeds.lastFetchedAt} nulls first limit 1`);
    return results[0] ?? null;

}