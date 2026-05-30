require("dotenv").config();

const http = require("http");

const app = require("./app");

const connectDB = require("./config/db");

const { initSocket } = require("./sockets/socket");



// Connect Database
connectDB();



const server = http.createServer(app);



// Initialize Socket.IO
initSocket(server);




const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});