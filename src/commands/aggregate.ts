



import {  getNextFeedToFetch, markFeedFetched } from "src/lib/db/queries/feeds";
import { checkForExistingPosts, createPost } from "src/lib/db/queries/posts";
import { NewPost } from "src/lib/db/schema";
import { parseDuration, formatDuration, handleError } from "src/lib/db/utils";
import { fetchFeed } from "src/rss/fetch";
import { RSSFeed } from "src/rss/types";


export async function handlerAgg(cmdName: string, ...args: string[]) {
  if(args.length !== 1){
    throw new Error(`usage: ${cmdName} <time-duration>`)
  }
  
  const timeArg = args[0]
  const timeBetweenRequests = parseDuration(timeArg)
  if  (timeBetweenRequests === null ){
    throw new Error('Invalid time frame')
  }
  console.log(`Collecting feeds every ${formatDuration(timeBetweenRequests)}`)
  scrapeFeeds().catch(handleError);

  const interval = setInterval(() => {
  scrapeFeeds().catch(handleError);
}, timeBetweenRequests);
    
await new Promise<void>((resolve) => {
  process.on("SIGINT", () => {
    console.log("Shutting down feed aggregator...");
    clearInterval(interval);
    resolve();
  });
});

}






export async function scrapeFeeds(){
  const nextFeed = await getNextFeedToFetch();
  if(!nextFeed){
   return
  }
  await markFeedFetched(nextFeed.id as string)
  const feedData = await fetchFeed(nextFeed.url as string)
  for (const item of feedData.channel.item) { 
    
    const newPost = {
      title: item.title,
      url: item.link,
      feedId: nextFeed.id as string,
      description: item.description,
      publishedAt: new Date(item.pubDate),
      
    }
    const isSaved = await checkForExistingPosts(newPost.url)
    if(!isSaved){
      await createPost(newPost)
    }
    
    }
  
}