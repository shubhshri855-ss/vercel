let app = require("./app.js");
const http = require("http");
const connectDb = require("./src/config/db");
const { initSocket } = require("./src/services/socket.service");

connectDb();

const server = http.createServer(app);
initSocket(server);

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});