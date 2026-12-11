import {MongoClient} from 'mongodb';
let promise;
export async function db(){if(!process.env.MONGODB_URI)throw Error('MONGODB_URI missing');if(!promise){const client=new MongoClient(process.env.MONGODB_URI,{maxPoolSize:20,serverSelectionTimeoutMS:8000});promise=client.connect().catch(async err=>{promise=undefined;await client.close().catch(()=>{});throw err})}return (await promise).db(process.env.MONGODB_DB||'nepalwood2027')}
