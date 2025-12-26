export function firstOrUndefined<T>(array: T[]){
   
    return array[0]
}

export function parseDuration(durationStr: string): number | null{
const regex = /^(\d+)(ms|s|m|h)$/;
const match = durationStr.match(regex);
if(match === null){
  return null
}
const numberPart = Number(match[1]);
const unitPart = match[2]


switch(unitPart){
  case "s":
    return numberPart * 1000;
  case "m":
    return numberPart * 60_000;
  case "h":
    return numberPart * 3_600_000;
  case "ms":
    return numberPart;
    default: 
    return null;
}
}

export function formatDuration(ms: number){
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}m${seconds}s`
}

export function handleError(err: unknown) {
  console.error(
    `Error scraping feeds: ${err instanceof Error ? err.message : err}`,
  );
}