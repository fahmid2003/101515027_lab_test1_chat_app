const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const mongoose = require('mongoose');
const cors = require('cors');

// 1. Import ALL three models
const User = require('./models/User');
const GroupMessage = require('./models/GroupMessage');
const PrivateMessage = require('./models/PrivateMessage');

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
    cors: { origin: "http://localhost:5173" } 
});

// MongoDB Connection
mongoose.connect('mongodb://localhost:27017/chatdb')
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('MongoDB connection error:', err));

// --- API ROUTES (For Signup/Login) ---

// Requirement: Signup Page
app.post('/signup', async (req, res) => {
    try {
        const { username, firstname, lastname, password } = req.body;
        const newUser = new User({ username, firstname, lastname, password });
        await newUser.save();
        res.status(201).send({ message: "User created successfully" });
    } catch (err) {
        res.status(400).send({ error: "Username already exists" });
    }
});

// Requirement: Login Page
app.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username, password });
        if (user) {
            res.send({ status: "success", username: user.username });
        } else {
            res.status(401).send({ error: "Invalid username or password" });
        }
    } catch (err) {
        res.status(500).send({ error: "Server error" });
    }
});

// --- SOCKET.IO LOGIC ---

io.on('connection', (socket) => {
    console.log(`User connected: ${socket.id}`);

    // Join Room logic
    socket.on('join_room', async (data) => {
        socket.join(data.room);
        
        // Load History from MongoDB
        const history = await GroupMessage.find({ room: data.room }).sort({ date_sent: 1 });
        socket.emit('load_history', history);
        
        // System message for joining
        socket.to(data.room).emit('receive_message', {
            from_user: "Chat App Bot",
            message: `${data.username} has joined the chat`,
            date_sent: new Date().toLocaleTimeString()
        });
    });

    socket.on('send_message', async (data) => {
        const newMessage = new GroupMessage({
            from_user: data.from_user,
            room: data.room,
            message: data.message,
            date_sent: new Date().toLocaleTimeString()
        });
        await newMessage.save(); 
        io.to(data.room).emit('receive_message', data);
    });

    // Private Messaging Logic (New)
    socket.on('private_message', async (data) => {
        const pMessage = new PrivateMessage({
            from_user: data.from_user,
            to_user: data.to_user,
            message: data.message
        });
        await pMessage.save();
        // Emit to a specific user ID if mapped, or handle via specific private event
        socket.to(data.to_user).emit('receive_private_message', data);
    });

    socket.on('typing', (data) => {
        socket.to(data.room).emit('display_typing', data);
    });

    socket.on('leave_room', (data) => {
        socket.leave(data.room);
        socket.to(data.room).emit('receive_message', {
            from_user: "Chat App Bot",
            message: `${data.username} has left the chat`,
            date_sent: new Date().toLocaleTimeString()
        });
    });

    socket.on('disconnect', () => console.log('User disconnected'));
});

server.listen(5000, () => console.log('Server running on port 5000'));