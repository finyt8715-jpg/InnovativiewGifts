import {MongoClient} from 'mongodb'
let connection
export async function getDatabase() {
  if (!connection) {
    const client = new MongoClient(process.env.MONGODB_URI, {
      maxPoolSize: 5, serverSelectionTimeoutMS: 5000
    })
    connection = client.connect().catch(error => {
      connection = undefined
      throw error
    })
  }
  return (await connection).db(process.env.MONGODB_DB || 'innovatiview_gifts')
}
