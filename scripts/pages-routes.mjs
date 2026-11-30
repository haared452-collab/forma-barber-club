import { copyFile, mkdir } from 'node:fs/promises'

const root = new URL('../dist/', import.meta.url)
const routes = ['design-a2', 'design-a', 'design-b', 'gallery-classic', 'gallery-editorial', 'gallery-slider']
await Promise.all(routes.map(async route => {
  const directory = new URL(route + '/', root)
  await mkdir(directory, { recursive: true })
  await copyFile(new URL('index.html', root), new URL('index.html', directory))
}))
