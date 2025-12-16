import { db } from "..";
import { and, eq } from "drizzle-orm";
import { feedFollows } from "../schema";
import { getFeedByUrl } from "./feeds";


export async function unfollowFeed(userId: string, feedUrl: string){
    const feed = await getFeedByUrl(feedUrl)
    if(!feed){
        throw new Error(`Feed: ${feedUrl} not found`)
    }
    await db.delete(feedFollows).where(
  and(
    eq(feedFollows.feedId, feed.id),
    eq(feedFollows.userId, userId),
  ),
)
}