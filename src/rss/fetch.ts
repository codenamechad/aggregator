
import { RSSFeed, RSSItem } from "./types"
import { XMLParser } from "fast-xml-parser"

export async function fetchFeed(feedUrl: string) {

   const response = await fetch(feedUrl, {
        headers: {
            "User-Agent": "gator"
        }
    })
    const resStr = await response.text()
    const parser = new XMLParser();
    const jsObj = parser.parse(resStr)
    if(!jsObj.rss){
        throw new Error('Missing RSS metadata')
    }
    
    if(!jsObj.rss.channel){
        throw new Error('Missing channel metadata')
    }
    const {title, link, description} = jsObj.rss.channel
    
    if(!title || !link || !description ){
        throw new Error('Missing important RSS channel metadata')
    }
    
    let channelItems = jsObj.rss.channel.item
    if(!Array.isArray(channelItems)){
        channelItems = []
    }
    const items: RSSItem[] = []
    for (let item of channelItems as any[]){
      const {
    title: itemTitle,
    link: itemLink,
    description: itemDescription,
    pubDate: itemPubDate,
  } = item;

        if(!itemTitle || !itemLink || !itemDescription || !itemPubDate){
            continue
        }
        items.push({
            title: itemTitle,
            link: itemLink,
            description: itemDescription,
            pubDate: itemPubDate
        })
    }
    const rssFeed: RSSFeed = {
        channel: {
            title: title,
            link: link,
            description: description,
            item: items
        }
    }
    return rssFeed
   
}