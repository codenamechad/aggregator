import { deleteAllUsers } from "src/lib/db/queries/users";


export async function handlerReset(_: string){
    try{
    await deleteAllUsers()
    console.log('Database successfully deleted!')
   
} catch(err){
    throw new Error(`Error deleting database: ${err}`)
    
   
}
}