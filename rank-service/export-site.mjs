// 从本地 rank-service 导出排行榜快照到官网 public/rank/data.json
// 用法：node rank-service/export-site.mjs
//   可用环境变量 RANK_URL 指定服务地址（默认 http://127.0.0.1:9010）
import { writeFileSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const base = (process.env.RANK_URL || 'http://127.0.0.1:9010').replace(/\/+$/, '')
const res = await fetch(`${base}/api/leaderboard`, { cache: 'no-store' })
if (!res.ok) throw new Error(`leaderboard HTTP ${res.status}`)
const data = await res.json()
const out = resolve(here, '../public/rank/data.json')
mkdirSync(dirname(out), { recursive: true })
writeFileSync(out, JSON.stringify(data, null, 2) + '\n', 'utf8')
console.log(`wrote ${out}`)
console.log(`updatedAt=${data.updatedAt} minigame=${(data.boards?.minigame || []).length}`)
