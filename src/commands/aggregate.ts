// src/commands/aggregate.ts

import { fetchFeed } from "src/rss/fetch";


export async function handlerAgg(_: string) {
  const feedURL = "https://www.wagslane.dev/index.xml";

  const feedData = await fetchFeed(feedURL);
   const feedDataStr = JSON.stringify(feedData, null, 2);
   console.log(feedDataStr)
}