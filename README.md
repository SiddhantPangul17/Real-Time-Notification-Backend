# ⚡ Real-Time Notification System

## Overview

This project implements a real-time notification system for a multi-store order management platform using WebSockets.

The application allows connected users to receive instant updates whenever:

* A new order is created
* An order status changes

Updates are pushed from the backend to the frontend in real time using Socket.IO, eliminating the need for manual page refreshes.

---

# Features

## Real-Time Order Updates

* New orders appear instantly on connected clients.
* Order status changes are reflected immediately.
* No polling required.

## Store-Based Event Filtering

* Clients subscribe to a specific store.
* Users only receive events related to their store.
* Reduces unnecessary network traffic.

## Automatic Reconnection

* Socket.IO automatically reconnects when the connection is lost.
* Users continue receiving updates after reconnecting.

## Scalable Architecture

* Event-driven design.
* Easy to extend for:

  * Inventory notifications
  * Delivery tracking
  * User activity monitoring
  * Admin dashboards

---

# Tech Stack

## Backend

* Node.js
* Express.js
* Socket.IO

## Frontend

* Next.js
* React
* Socket.IO Client

---

# Project Structure

backend/
│
├── server.js
├── routes/
│ └── orders.js
├── socket/
│ └── socketHandler.js
├── controllers/
│ └── orderController.js
└── data/
└── orders.json

frontend/
│
├── app/
│ ├── page.js
│ └── store/[storeId]/page.js
├── components/
│ ├── OrderList.jsx
│ └── SocketProvider.jsx
└── services/
└── socket.js

---

# WebSocket Events

## Client → Server

### join-store

Sent when a user enters a store dashboard.

Payload:

{
"storeId": "101"
}

Purpose:

* Join a store-specific room.

---

## Server → Client

### order-created

Triggered when a new order is created.

Payload:

{
"id": 1,
"storeId": "101",
"customer": "John",
"status": "Pending"
}

---

### order-status-updated

Triggered when an order status changes.

Payload:

{
"id": 1,
"storeId": "101",
"status": "Delivered"
}

---

# API Endpoints

## Create Order

POST /orders

Request:

{
"storeId": "101",
"customer": "John",
"item": "Laptop",
"status": "Pending"
}

Response:

{
"message": "Order created successfully"
}

---

## Update Order Status

PUT /orders/:id

Request:

{
"status": "Delivered"
}

Response:

{
"message": "Order updated successfully"
}

---

## Get Orders

GET /orders

Response:

[
{
"id": 1,
"storeId": "101",
"customer": "John",
"status": "Pending"
}
]

---

# Socket.IO Flow

1. User opens store dashboard.
2. Frontend connects to Socket.IO server.
3. Frontend emits:

socket.emit("join-store", storeId)

4. Backend places user inside the corresponding room.

socket.join(storeId)

5. New order created.
6. Backend emits:

io.to(storeId).emit("order-created", order)

7. Connected users instantly receive the update.

8. Order status changes.

9. Backend emits:

io.to(storeId).emit("order-status-updated", updatedOrder)

10. Frontend updates UI automatically.

---

# Running the Project

## Backend Setup

Install dependencies

npm install

Start server

npm run dev

Server runs on:

http://localhost:5000

---

## Frontend Setup

Install dependencies

npm install

Start development server

npm run dev

Frontend runs on:

http://localhost:3000

---

# Bonus Features Implemented

✅ Socket.IO Reconnection Handling

✅ Store-Based Event Filtering

✅ Room-Based Architecture

✅ Event-Driven Notifications

✅ Real-Time Order Creation

✅ Real-Time Status Updates

---

# Future Improvements

* Authentication & Authorization
* Redis Adapter for Multi-Server Scaling
* Notification History
* Push Notifications
* Role-Based Access Control
* Kafka/Event Streaming Integration

---

# Architecture Summary

Frontend (Next.js)
↓
Socket.IO Client
↓
WebSocket Connection
↓
Socket.IO Server
↓
Express APIs
↓
Order Database

The system ensures that order updates are delivered instantly and only to the users who need them, providing a highly responsive and scalable real-time experience.
