# 🔒 SecureChat

A browser-based, end-to-end encrypted chat application built with **React.js**, **Node.js**, **Express**, **MongoDB**, and **OpenPGP.js**. SecureChat ensures that only you and your chat partner can read your messages—**not even the server can decrypt them**.

---

## 🚀 Features

- **End-to-End Encryption:** All messages are encrypted in the browser using OpenPGP.js. Only sender and recipient can decrypt.
- **Hybrid Encryption:** Each message is encrypted with a random AES key, which is then encrypted with both the sender's and recipient's public keys.
- **Secure Key Management:**  
  - RSA key pairs are generated in the browser.
  - The private key is encrypted with your password and downloaded as a file (never sent to the server).
  - The public key is stored securely in the database.
  - The decrypted private key is kept only in memory for your session.
- **User Authentication:** JWT-based login and registration.
- **Real-Time Messaging:** Instant message delivery using Socket.io.
- **Modern Responsive UI:** Clean, mobile-friendly interface.
- **Online Status:** See who is online in your contact list.
- **Session Security:** Password and private key file are required only once per session to unlock your private key.

---

## 🛠️ Tech Stack

- **Frontend:** React.js, OpenPGP.js
- **Backend:** Node.js, Express.js, Socket.io
- **Database:** MongoDB
- **Encryption:** OpenPGP.js (RSA + AES hybrid)
- **Transport:** REST API & WebSockets

---

## 📦 Project Structure

```
securechat/
  backend/
    config/
    models/
    routes/
    middleware/
    server.js
    .env.example
  frontend/
    public/
    src/
      components/
      services/
      styles/
      App.js
      index.js
    package.json
  README.md
```

---

## ⚡ Getting Started

### 1. **Clone the repository**

```bash
git clone https://github.com/yourusername/securechat.git
cd securechat
```

### 2. **Setup Environment Variables**

```bash
cp backend/.env.example backend/.env
# Edit backend/.env and set your MongoDB URI and JWT secret
```

### 3. **Install Dependencies**

```bash
npm run install-all
```
Or, install separately:
```bash
cd backend && npm install
cd ../frontend && npm install
```

### 4. **Start the App**

```bash
npm run dev
```
- The backend runs on `http://localhost:5000`
- The frontend runs on `http://localhost:3000`

---

## 👤 User Flow

### **Registration**
- Enter a username and password.
- The browser generates an RSA key pair.
- The private key is encrypted with your password (AES) and **downloaded as a file**.  
  **Keep this file safe!**
- The public key and fingerprint are sent to the server and stored in the database.

### **Login**
- Enter your username.
- Upload your encrypted private key file.
- Enter your password to decrypt your private key (never sent to the server).
- The decrypted private key is kept only in memory for the session.

### **Sending Messages**
- Select a contact from the sidebar.
- Type your message and send.
- The message is encrypted with a random AES key.
- The AES key is encrypted with both your and the recipient's public keys.
- The encrypted message and key are sent to the server and delivered in real-time.

### **Receiving Messages**
- The browser uses your private key to decrypt the AES key.
- The AES key is used to decrypt the message.
- Only you and the recipient can read the message.

---

## 🔐 Security Highlights

- **Zero-Knowledge:** The server never sees your password or decrypted private key.
- **Forward Secrecy:** Each message uses a new random AES key.
- **Hybrid Encryption:** Combines speed (AES) and security (RSA).
- **No Plaintext Storage:** All sensitive data is encrypted at rest and in transit.
- **Session Security:** Decrypted private key is never stored in localStorage—only in memory.

---

## 📁 Key Files

### **Backend**
- `backend/server.js` - Express server and Socket.io setup
- `backend/models/User.js` - User schema (public key, fingerprint, online status)
- `backend/models/Message.js` - Message schema (encrypted content, AES key)
- `backend/routes/auth.js` - Registration, login, logout
- `backend/routes/users.js` - User listing and lookup
- `backend/routes/messages.js` - Message send/retrieve
- `backend/middleware/auth.js` - JWT authentication middleware
- `backend/config/database.js` - MongoDB connection

### **Frontend**
- `frontend/src/components/Auth/Login.js` - Login form and logic (private key file upload + password)
- `frontend/src/components/Auth/Register.js` - Registration form and logic (key generation, file download)
- `frontend/src/components/Chat/ChatContainer.js` - Main chat UI and logic (private key unlock, message decryption)
- `frontend/src/services/crypto.js` - All cryptographic operations (key generation, encryption, decryption)
- `frontend/src/services/api.js` - API calls (auth, users, messages)
- `frontend/src/services/socket.js` - WebSocket (Socket.io) logic
- `frontend/src/styles/App.css` - Main styles

---

## 📝 How It Works (Technical Overview)

1. **Key Generation:**  
   - On registration, the browser generates an RSA key pair.
   - The private key is encrypted with your password using AES and downloaded as a file.
   - The public key and fingerprint are sent to the server.

2. **Message Encryption:**  
   - Each message is encrypted with a random AES key.
   - The AES key is encrypted with both the sender's and recipient's public keys.
   - The encrypted message and AES key are sent to the server.

3. **Message Decryption:**  
   - The recipient (or sender) uses their private key to decrypt the AES key.
   - The AES key is used to decrypt the message.

4. **Real-Time Delivery:**  
   - Messages are delivered instantly using Socket.io.

---

## ❓ FAQ

**Q: Can the server read my messages?**  
A: No. All messages are end-to-end encrypted. Only you and your chat partner can decrypt them.

**Q: Where is my private key stored?**  
A: Your private key is encrypted with your password and downloaded as a file. The decrypted key is only ever in your browser’s memory for your session.

**Q: What if I forget my password or lose my private key file?**  
A: You will not be able to decrypt your private key or your messages. There is no password reset for security reasons. You can re-register to generate a new key pair, but old messages will be inaccessible.

**Q: Can I use this on multiple devices?**  
A: Yes, but you must upload your private key file and enter your password on each device to decrypt your private key.

---

## 🧑‍💻 Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.

---

## 📜 License

This project is licensed under the MIT License.

---

## 🙏 Acknowledgements

- [OpenPGP.js](https://openpgpjs.org/)
- [React](https://react.dev/)
- [Node.js](https://nodejs.org/)
- [MongoDB](https://mongodb.com/)
- [Socket.io](https://socket.io/)

---

**Built with ❤️ for privacy and security.**
