import { readdir, readFile, writeFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'

const files = await readdir('out', { recursive:true, withFileTypes:true })
const assets = files.filter(file => file.isFile()).map(file => file.parentPath.slice(3).replace(/^\//,'') + '/' + file.name)
  .map(name => name.replace(/^\//,'')).filter(name => /^(?:_next\/static\/|images\/|fonts\/|icon-)|^manifest\.webmanifest$/.test(name)).sort()
assets.unshift('./')
const hash = createHash('sha256')
for (const path of assets) hash.update(await readFile(path === './' ? 'out/index.html' : 'out/' + path))
const template = await readFile('public/sw.js', 'utf8')
hash.update(template)
const output = template.replace('__PASSPORT_VERSION__', hash.digest('hex').slice(0,16)).replace('__PASSPORT_ASSETS__', JSON.stringify(assets))
await writeFile('out/sw.js', output)
