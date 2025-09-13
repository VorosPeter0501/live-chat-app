import {createServer} from "http";
import {Server} from "socket.io";

const httpServer = createServer();
const io = new Server(httpServer, {
    cors: {
        origin: "*", //react dev szeró bárki csatlakozhat a hálózaton
        methods: ["GET", "POST"],
    },
});

io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("chat message", (msg) => {
        console.log("Message: ", msg);
        io.emit("chat message", msg);
    });
    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
    });
});

const PORT: number = Number(process.env.PORT) || 3000;

httpServer.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});