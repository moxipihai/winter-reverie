import { DatabaseSync } from 'node:sqlite';
import {readFileSync,readdirSync} from 'node:fs';
export function openDB(path=':memory:') {
  const db=new DatabaseSync(path);
  const dir=new URL('../drizzle/',import.meta.url);
  for(const file of readdirSync(dir).filter(x=>x.endsWith('.sql')).sort())for(const sql of readFileSync(new URL(file,dir),'utf8').split(';').filter(x=>x.trim()))db.exec(sql);
  return {prepare(sql){
    const stmt=db.prepare(sql);
    const withParams=(params)=>({async first(){return stmt.get(...params)},async all(){return {results:stmt.all(...params)}}});
    return {...withParams([]),bind(...params){return withParams(params)}};
  }};
}
