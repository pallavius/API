# Contact Manager API

A simple RESTful API built with Node.js, Express, and MongoDB (Mongoose) for managing contacts. This API allows you to create, read, update, and delete contact information.

## Features

- Add new contacts
- View all contacts
- View a single contact by ID
- Update contact details
- Delete a contact

## Technologies Used

- Node.js
- Express.js
- MongoDB (with Mongoose)
- Nodemon (for development)

## Project Structure

```
contactmanager-api/
│
├── config/
│   └── db.js              # MongoDB connection setup
├── models/
│   └── contactModel.js    # Mongoose schema for contacts
├── routes/
│   └── contactsRoutes.js  # API routes for contacts
├── server.js              # Main server file
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm installed
- MongoDB Atlas account or local MongoDB instance

### Installation

1. Clone the repository:
    ```
    git clone <repository-url>
    cd contactmanager-api
    ```

2. Install dependencies:
    ```
    npm install
    ```

3. Set up MongoDB:
    - Update the MongoDB connection string in `config/db.js` with your credentials.

4. Start the server:
    ```
    npm run dev
    ```
    The server will run on [http://localhost:5000](http://localhost:5000).

## API Endpoints

| Method | Endpoint              | Description                |
|--------|-----------------------|----------------------------|
| GET    | `/api/contacts`       | Get all contacts           |
| GET    | `/api/contacts/:id`   | Get a contact by ID        |
| POST   | `/api/contacts`       | Create a new contact       |
| PUT    | `/api/contacts/:id`   | Update a contact by ID     |
| DELETE | `/api/contacts/:id`   | Delete a contact by ID     |

## Example Contact Object

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "address": "123 Main St"
}
```

