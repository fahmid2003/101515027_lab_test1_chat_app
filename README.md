# Full-Stack Chat Application (Lab Test 1)

This is a real-time chat application built with **React**, **Node.js**, **Socket.io**, and **MongoDB**. It supports room-based messaging, user authentication, and persistent chat history.

## 🚀 Getting Started

### 1. Prerequisites
* **Node.js** installed on my machine.
* **MongoDB** running locally on `mongodb://localhost:27017/chatdb`.

### 2. Backend Setup
1.  Open a terminal and navigate to the `server` folder:
    ```bash
    cd server
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the server:
    ```bash
    node server.js
    ```
    *The server will run on `http://localhost:5000`.*

### 3. Frontend Setup
1.  Open a second terminal and navigate to the `client` folder:
    ```bash
    cd client
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the Vite development server:
    ```bash
    npm run dev
    ```
    *Open `http://localhost:5173` in my browser.*

## 🛠️ Features Implemented
* **User Management**: Signup and Login with data stored in MongoDB.
* **Room Selection**: Join specific rooms (DevOps, Cloud Computing, etc.).
* **Persistence**: All chat messages are saved to a `GroupMessage` collection.
* **Real-time Features**: 
    * Live messaging via Socket.io.
    * "User is typing..." indicator.
    * System notifications when users join or leave.
* **Session Support**: Username is saved to `localStorage` for session persistence.

## 📂 Folder Structure
* `/server/models`: Contains Mongoose schemas (User, GroupMessage, PrivateMessage).
* `/client/src/components`: UI components for Join/Signup and Chat interface.