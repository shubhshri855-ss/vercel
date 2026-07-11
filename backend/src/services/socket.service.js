const { Server } = require("socket.io");
const { redisConnection } = require("./queue.service");

let io;

const initSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: process.env.FRONTEND_URL || "http://localhost:5173",
      credentials: true
    }
  });

  io.on("connection", (socket) => {
    console.log("Client connected:", socket.id);

    // Subscribe to specific project logs
    socket.on("subscribe", (projectId) => {
      socket.join(projectId);
      console.log(`Socket ${socket.id} joined project room: ${projectId}`);
    });

    socket.on("disconnect", () => {
      console.log("Client disconnected:", socket.id);
    });
  });
  
  // Listen to Redis PubSub for real-time logs from the Build Server
  const sub = redisConnection.duplicate();
  sub.on('error', (err) => {
    if (err.code !== 'ECONNREFUSED') {
      console.error('Redis Sub Error:', err.message);
    }
  });
  sub.subscribe('build-logs');
  sub.on('message', (channel, message) => {
    if (channel === 'build-logs') {
      const logData = JSON.parse(message);
      // logData = { projectId, log }
      io.to(logData.projectId).emit('log', logData.log);
    }
  });
};

const getIo = () => {
  if (!io) throw new Error("Socket.io not initialized!");
  return io;
};

module.exports = { initSocket, getIo };
