import { NewPost, posts, Post, feedFollows, feeds } from "../schema";
import { db } from "..";
import { desc, eq } from "drizzle-orm";



export async function createPost(post: NewPost) {
    const [result] = await db.insert(posts).values(post).returning();
    return result
}

export async function getPostsForUser(userId: string, limit: number){
    const results= await db.select()
    .from(posts)
    .innerJoin(feedFollows, eq(posts.feedId, feedFollows.feedId))
    .innerJoin(feeds, eq(posts.feedId, feeds.id))
    .where(eq(feedFollows.userId, userId))
    .orderBy(desc(posts.createdAt))
    .limit(limit);
    return results
}

export async function checkForExistingPosts(url: string){
    const result = await db.select().from(posts).where(eq(posts.url, url));
    if(result.length > 0){
        return true
    }
    return false
}