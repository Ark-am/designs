import { createServer } from 'vite'

export default async function start() {
  const server = await createServer({
    base: '/designs/ark-am-press/',
    server: { host: '127.0.0.1', port: 5222, strictPort: true },
  })
  await server.listen()
  return () => server.close()
}
