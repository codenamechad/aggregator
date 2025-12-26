import { getPostsForUser } from "src/lib/db/queries/posts";
import { User } from "src/lib/db/schema";



export async function handlerBrowse(cmdName: string, user: User, ...args: string[]) {
   let limit = 2;

 if (args.length === 1) {
  const parsed = Number(args[0]);
  if (Number.isNaN(parsed)) {
    throw new Error(`usage: ${cmdName} [limit]`);
  }
  limit = parsed;
} else if (args.length > 1) {
  throw new Error(`usage: ${cmdName} [limit]`);
}
  const posts = await getPostsForUser(user.id, limit)
  
    for (const post of posts) {
  console.log(`${post.posts.publishedAt} from ${post.feeds.name}`);
  console.log(`--- ${post.posts.title} ---`);
  console.log(`    ${post.posts.description}`);
  console.log(`Link: ${post.posts.url}`);
  console.log(`=====================================`);
}
  }
