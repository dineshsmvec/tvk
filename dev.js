import { createServer } from "vite"
import react from "@vitejs/plugin-react"

const server = await createServer({
  configFile: false,
  plugins: [react()],
  server: { port: 5173 }
})
await server.listen()
server.printUrls()
