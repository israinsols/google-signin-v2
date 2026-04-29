# Google Sign-In V2

A full-stack application featuring a React-based frontend and a Node.js backend. This project demonstrates Google authentication flows and data handling.

## Project Structure

- `google-signin2/`: The frontend application built with Vite, React, and Tailwind CSS.
- `google-backend/`: The backend server powered by Express.js, providing API endpoints and handling authentication logic.

## Features

- **Frontend**: Responsive UI using React and Tailwind CSS.
- **Backend**: Express server with CORS and environment variable support.
- **Authentication**: Integration with Google Sign-In (V2).
- **Notifications**: Email notifications via Nodemailer.

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/israinsols/google-signin-v2.git
   ```

2. Install dependencies for the backend:
   ```bash
   cd google-backend
   npm install
   ```

3. Install dependencies for the frontend:
   ```bash
   cd ../google-signin2
   npm install
   ```

### Running the Application

1. **Start the Backend**:
   ```bash
   cd google-backend
   npm start
   ```

2. **Start the Frontend**:
   ```bash
   cd google-signin2
   npm run dev
   ```

## Configuration

Ensure you create a `.env` file in both `google-backend/` and `google-signin2/` directories with the necessary credentials (API keys, client IDs, etc.) before running the application.

## License

This project is licensed under the MIT License.
