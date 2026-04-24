import { Server } from "socket.io";
import { updateSocketConnectionId } from "../../modules/user/user.service.js";
import { extractUserIdFromJwtToken } from "../../modules/auth/auth.helper.js";

let io;
export const initSocket = (server) => {
  io = new Server(server, {
    cors: { origin: "*" },
  });

  io.on("connection", async (socket) => {
    const token = socket?.handshake?.query?.token;
    const socketId = socket?.id;

    console.log("🟢 Client Connected:", token, socket.id);

    if (token) {
      const userId = extractUserIdFromJwtToken(token);
      await updateSocketConnectionId({ userId, socketId });
    }

    //-listen message event
    socket.on("message", (data) => {
      console.log("Received:", data);
      socket.emit("messageResponse", { message: "Message received!", data });
    });

    //--disconnect event
    socket.on("disconnect", () => {
      console.log("🔴 Client Disconnected:", socket.id);
    });
  });

  return io;
};

export const getIO = () => {
  if (!io) {
    console.log("Socket.io not initialized!");
  }
  return io;
};

//--emit event--//
export const emitEvent = ({ eventName, socketIds, data }) => {
  const io = getIO();
  io.to(socketIds).emit(eventName, {
    details: data,
  });
  return;
};
