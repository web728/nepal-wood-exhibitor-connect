import {randomBytes,scryptSync,timingSafeEqual,createHash} from 'node:crypto';
export const token=()=>randomBytes(32).toString('hex');export const digest=x=>createHash('sha256').update(x).digest('hex');export function hash(p){const s=token();return s+':'+scryptSync(p,s,64).toString('hex')}export function verify(p,h){try{const [s,v]=h.split(':');return timingSafeEqual(Buffer.from(v,'hex'),scryptSync(p,s,64))}catch{return false}}

import {scrypt} from 'node:crypto';
import {promisify} from 'node:util';
const derive=promisify(scrypt);
export async function hashAsync(p){const salt=token();return salt+':'+(await derive(p,salt,64)).toString('hex')}
export async function verifyAsync(p,h){try{const [salt,v]=h.split(':');return timingSafeEqual(Buffer.from(v,'hex'),await derive(p,salt,64))}catch{return false}}
