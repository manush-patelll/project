import http from "http";
import { WebSocketServer } from "ws";
import { createWebSocketSyncServer } from "@tldraw/sync";

const PORT = process.env.PORT || 3005;
const HOST = process.env.HOST || '0.0.0.0';

const server = http.createServer();
const wss = new WebSocketServer({
    server,
    path: "/api/tldraw"
});

const syncServer = createWebSocketSyncServer({ webSocketServer: wss });

server.listen(PORT, HOST, () => {
    console.log(`✅ TLDraw Sync server running on ws://${HOST}:${PORT}`);
});
