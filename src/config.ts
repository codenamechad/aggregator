import fs from "fs";
import os from "os";
import path from "path";
import { exit } from "process";


export type Config = { 
    dbUrl: string
    currentUserName: string
}



export function setUser(username:string) {
const oldCfg = readConfig();
const newCfg = { dbUrl: oldCfg.dbUrl, currentUserName: username };
writeConfig(newCfg);
  
}

export function readConfig(): Config{
    const configPath: string = getConfigFilePath()
    const rawJsonString: string = fs.readFileSync(configPath, {encoding: "utf-8"})
    const parsedJson = JSON.parse(rawJsonString)
    return validateConfig(parsedJson)


}

function getConfigFilePath(): string {
    const homePath:string = os.homedir()
    const filePath: string = path.join(homePath, ".gatorconfig.json")
    return filePath
}

function writeConfig(cfg: Config): void{
    const configPath = getConfigFilePath()
    const configObj = {
        db_url: cfg.dbUrl,
        current_user_name: cfg.currentUserName
    }
    const jsonString = JSON.stringify(configObj)
    fs.writeFileSync(configPath, jsonString)
}

function validateConfig(rawConfig: any): Config{
    if(!rawConfig || typeof rawConfig.db_url !== "string"){
        throw new Error("Please provide a valid DB url")
    }
    if(typeof rawConfig.current_user_name !== "string"){
    return {
        dbUrl: rawConfig.db_url,
        currentUserName: "",
    }
}
    return {
        dbUrl: rawConfig.db_url,
        currentUserName: rawConfig.current_user_name 
    }
}


