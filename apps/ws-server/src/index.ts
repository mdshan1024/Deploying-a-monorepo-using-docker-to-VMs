import { client } from "@repo/db/client";
import WebSocket, { WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 4000 });

wss.on("connection", (ws: WebSocket) => {
    console.log("New client connected");
    ws.on("message", (message) => {
        console.log(`Received message: ${message}`);
    });
});

wss.on("close", () => {
    console.log("Client disconnected");
});

console.log("WebSocket server is running on ws://localhost:4000");

