import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer);

// статические файлы
app.use(express.static("public"));

// подключение пользователей
io.on("connection", (socket) => {
  console.log(" User connected:", socket.id);

  // получение сообщения от клиента
  socket.on("chat message", (msg) => {
    console.log(" Message:", msg);

    // отправка обратно клиенту
    socket.emit("chat message", `Server received: ${msg}`);
  });

  // отключение
  socket.on("disconnect", () => {
    console.log(" User disconnected:", socket.id);
  });
});

// запуск сервера
httpServer.listen(3000, () => {
  console.log(" Server running on http://localhost:3000");
});