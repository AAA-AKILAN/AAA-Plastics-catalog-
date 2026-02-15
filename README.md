# Product Catalog Generator - Setup Instructions

This project is a full-stack Product Catalog Management System using Node.js, Express, SQLite, and Vanilla JS/Tailwind CSS.

## Prerequisites

You must have **Node.js** installed on your system.
1.  Download and install Node.js from [nodejs.org](https://nodejs.org/).
2.  Verify installation by running `node -v` and `npm -v` in your terminal.

## Installation

1.  Open this folder in VS Code or your terminal.
2.  Install the required dependencies:
    ```bash
    npm install
    ```

## Database Setup

Before running the application, you need to seed the database with the initial admin user and some dummy data.

1.  Run the seed script:
    ```bash
    node seed.js
    ```
    *   This will create `database.sqlite` and populate it.
    *   **Admin Credentials**:
        *   Username: `admin`
        *   Password: `admin123`

## Running the Application

1.  Start the server:
    ```bash
    npm start
    ```
    Or for development (auto-restart):
    ```bash
    npm run dev
    ```
2.  Open your browser and navigate to:
    *   **Public Catalog**: [http://localhost:3000](http://localhost:3000)
    *   **Admin Panel**: [http://localhost:3000/admin](http://localhost:3000/admin)

## Features

-   **Public Catalog**: View, search, filter, and sort products. Export catalog to PDF.
-   **Admin Dashboard**: Overview of stats.
-   **Product Management**: Add, edit, delete products with image upload.
-   **Category Management**: Manage product categories.
-   **Secure Auth**: Session-based authentication for admin routes.

## Troubleshooting

-   If you see "SQLite error", ensure you ran `node seed.js` first.
-   If images don't load, ensure the `public/uploads` folder exists (it is created automatically, but check permissions).
