import { Server as NetServer } from "http";
import { NextApiRequest } from "next";
import { Server as ServerIO } from "socket.io";
import { Socket } from "net";

export const config = {
  api: {
    bodyParser: false,
  },
};

interface CustomSocket extends Socket {
  server: NetServer & {
    io?: ServerIO;
  };
}

interface SocketResponse {
  socket: CustomSocket;
  end: (data?: any) => void;
}

const ioHandler = async (req: NextApiRequest, res: SocketResponse) => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    res.end();
    return;
  }

  try {
    // Prefer a global singleton to survive hot reloads in dev.
    const globalAny: any = globalThis as any;
    if (!globalAny.__io) {
      const path = "/api/socket/io";
      const httpServer = res.socket.server;

      const io = new ServerIO(httpServer, {
        path,
        addTrailingSlash: false,
        cors: {
          origin: process.env.NEXT_PUBLIC_SITE_URL || "*",
          methods: ["GET", "POST"],
          credentials: true,
        },
        transports: ["websocket", "polling"],
        destroyUpgrade: false,
        pingTimeout: 60000,
        upgradeTimeout: 10000,
        perMessageDeflate: false,
        allowEIO3: true,
        maxHttpBufferSize: 1e8,
      });

      // Handle connection
      io.on("connection", (socket) => {
        try {
          console.log("Socket connected:", socket.id);
          // Log current connected count
          const count = io.of("/").sockets.size;
          console.log(`Connected sockets: ${count}`);

          socket.on("error", (error) => {
            console.error("Socket error for", socket.id, ":", error);
            // Clean up on error
            try {
              socket.disconnect(true);
            } catch (e) {
              console.error("Error during error cleanup:", e);
            }
          });

          socket.on("disconnect", (reason) => {
            console.log("Socket disconnected:", socket.id, reason);
            const remaining = io.of("/").sockets.size;
            console.log(`Remaining sockets after disconnect: ${remaining}`);
          }); // Handle upgrade errors
          socket.on("upgradeError", (error) => {
            console.error("Socket upgrade error:", error);
          });
        } catch (e) {
          console.error("Error in connection handler:", e);
          // Attempt to clean up on handler error
          try {
            socket.disconnect(true);
          } catch (cleanupError) {
            console.error("Error during cleanup:", cleanupError);
          }
        }
      });

      globalAny.__io = io;
      // also attach to the Node http server so other handlers can access it
      res.socket.server.io = io;
    } else {
      // re-attach existing io to the server in case Next's dev server replaced the socket object
      const existing = globalAny.__io as ServerIO;
      if (!res.socket.server.io) {
        res.socket.server.io = existing;
      }
    }

    res.end();
  } catch (error) {
    console.error("Socket initialization error:", error);
    res.end();
  }
};

export default ioHandler;
