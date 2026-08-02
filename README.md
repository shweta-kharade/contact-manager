# 📇 Contact Manager

A full-stack contact management application with glass-morphism UI, built with React, Node.js, Express, and MongoDB.

![alt text](image.png)

## ✨ Features

### Core Features
- ✅ **CRUD Operations** - Create, Read, Update, and Delete contacts
- ✅ **Real-time Search** - Search contacts by name, email, phone, company, or address
- ✅ **Glass-morphism UI** - Modern frosted glass design with animated gradients
- ✅ **Responsive Design** - Works on desktop, tablet, and mobile devices
- ✅ **Form Validation** - Client and server-side validation with error messages
- ✅ **Toast Notifications** - Beautiful notifications for all actions

### Advanced Features
- 🔍 **Debounced Search** - Optimized search with 300ms delay
- 🎨 **Animated Background** - Dynamic gradient with floating glass orbs
- 📱 **Mobile Optimized** - Fully responsive for all screen sizes
- 🎯 **Keyboard Support** - Escape key to clear search
- 📊 **Search Statistics** - Real-time result count display
- 🖼️ **Contact Avatars** - Auto-generated initials avatar

## 🚀 Tech Stack

### Frontend
- **React 18** - UI Framework
- **Axios** - HTTP Client
- **React Toastify** - Toast Notifications
- **CSS3** - Glass-morphism effects, animations

### Backend
- **Node.js** - Runtime Environment
- **Express.js** - Web Framework
- **MongoDB** - Database
- **Mongoose** - ODM Library
- **CORS** - Cross-Origin Resource Sharing

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v14 or higher)
- [MongoDB](https://www.mongodb.com/) (v4.4 or higher)
- [npm](https://www.npmjs.com/) (v6 or higher)
- [Git](https://git-scm.com/)

## 🛠️ Installation

### 1. Clone the Repository
```bash
git clone https://github.com/shweta-kharade/contact-manager.git
cd contact-manager


2. Backend setup
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Start MongoDB (in a separate terminal)
# For macOS with Homebrew:
brew services start mongodb-community

# For Linux:
sudo systemctl start mongod

# For Windows (as Administrator):
net start MongoDB

# Start the backend server
npm run dev

3. Frontend setup
# Navigate to frontend directory (from root)
cd frontend

# Install dependencies
npm install

# Start the frontend development server
npm start



