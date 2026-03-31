import io from "socket.io-client";
import React from "react";
import dotenv from "dotenv"
dotenv.config();
console.log(process.env.REACT_APP_API_URI,"socket")
const ENDPOINT = process.env.REACT_APP_API_URI;

// var socket;

// function connectSocket(token) {
//     socket = io(ENDPOINT, {
//         query: { auth: token },
//     });
//     return socket;
// }

// const SocketContext = React.createContext(socket);

// export default connectSocket;

export const socket = io(ENDPOINT);

export const SocketContext = React.createContext();
