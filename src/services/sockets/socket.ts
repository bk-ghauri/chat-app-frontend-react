import { io, Socket } from "socket.io-client";

const API_URL = import.meta.env.VITE_API_URL;

let socket: Socket | null = null;

export function initSocket() {
  if (!socket) {
    socket = io(`${API_URL}`, {
      transports: ["websocket"],
      auth: {
        token: localStorage.getItem("access_token"),
      },
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 2000,
    });

    socket.on("connect", () => {
      console.log("[Socket] Connected:", socket?.id);
    });

    socket.on("disconnect", (reason) => {
      console.log("[Socket] Disconnected:", reason);
    });

    socket.on("connect_error", (err) => {
      console.error("[Socket] Connection error:", err.message);
    });

    socket.on("authenticated", (data) => {
      if (data.success) console.log("[Socket] Authenticated successfully");
    });
  }

  return socket;
}

export function getSocket(): Socket {
  if (!socket) {
    throw new Error("Socket not initialized. Call initSocket() first.");
  }
  return socket;
}

export function closeSocket() {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}
