# VaultX – Personal Digital Vault

VaultX is a secure Personal Digital Vault web application developed as a university group project. It allows registered users to securely store, organize, and manage their private documents and credential records in one place.

The system uses an **ASP.NET Core Web API** backend, a responsive **HTML/CSS/JavaScript** frontend, and **SQL Server** for data storage. Security mechanisms including JWT authentication, BCrypt password hashing, AES-GCM encryption, SHA-256 integrity hashing, role-based authorization, and private document storage are used to protect sensitive user data.

---

## Features

- User registration and login
- JWT-based authentication and authorization
- Secure password hashing using BCrypt
- Personal profile management
- Folder creation, viewing, renaming, and deletion
- Secure document upload and storage
- Document viewing, downloading, renaming, searching, and deletion
- AES-GCM encryption for sensitive stored data
- SHA-256 document integrity verification
- Secure credential/password vault
- Credential passwords masked by default
- Search and basic filtering
- User dashboard with vault statistics
- Administrator dashboard
- Administrator user account management
- Role-based access control
- User data ownership protection
- Light and dark interface themes
- Responsive frontend interface
- Centralized frontend API configuration

---

## Technology Stack

### Frontend

- HTML5
- CSS3
- JavaScript
- Fetch API

### Backend

- ASP.NET Core Web API
- C#
- Entity Framework Core

### Database

- SQL Server
- SQL Server Management Studio (SSMS)

### Security

- JWT Authentication
- BCrypt Password Hashing
- AES-GCM Encryption
- SHA-256 Integrity Hashing
- Role-Based Authorization

---

## Project Structure

The backend follows a layered structure containing:

- Controllers
- Services
- Interfaces
- DTOs
- Models
- Data / DbContext
- Entity Framework Core Migrations
- Security Services
- Private Document Storage

The frontend is separated into:

- HTML pages
- CSS stylesheets
- JavaScript modules
- Shared API configuration
- Frontend assets

This separation helps keep the application organized and separates presentation, business logic, data access, and security responsibilities.

---

## Database Setup

VaultX uses **Entity Framework Core migrations** to create and update the SQL Server database schema.

After configuring the SQL Server connection string in `appsettings.json`, open the **Package Manager Console** in Visual Studio and run:

```powershell
Update-Database
```

This applies the existing Entity Framework Core migrations and creates or updates the required database schema.

---

## Running the Backend

1. Open the VaultX solution in Visual Studio.
2. Check the SQL Server connection string in `appsettings.json`.
3. Open **Package Manager Console**.
4. Run:

```powershell
Update-Database
```

5. Build the solution.
6. Run the ASP.NET Core Web API.
7. Open Swagger to verify that the API is running correctly.

---

## Running the Frontend

1. Open the VaultX frontend project in Visual Studio Code.
2. Open `js/config.js`.
3. Ensure that the API base URL matches the running backend URL.
4. Start the frontend using Live Server.
5. Open the login page in the browser.
6. Register a new user or log in using an existing account.

---

## API Configuration

The frontend uses a centralized `config.js` file to define the backend API base URL.

This prevents the backend URL from being hardcoded separately in multiple JavaScript files.

If the backend URL or port changes when the project is run on another computer, only the API base URL in `config.js` needs to be updated.

---

## Main Modules

### Authentication

Handles user registration, login, JWT authentication, password hashing, and authenticated access to protected resources.

### Profile Management

Allows authenticated users to view and update their personal profile information.

### Folder Management

Allows users to create, view, rename, and delete their own folders.

Folders are associated with the authenticated user so that users can access only their own folder structure.

### Document Management

Allows users to:

- Upload documents
- View owned documents
- Download documents
- Rename documents
- Search documents
- Delete documents

Uploaded documents are stored privately. Encryption is used to protect stored document data, while SHA-256 integrity hashing is used to detect unexpected modification of stored documents.

### Credential Vault

Allows users to securely:

- Add credential records
- View credential records
- Update credential records
- Delete credential records

Sensitive credential passwords are protected using AES-GCM encryption and are masked by default in the frontend interface.

### Dashboard

Displays user-specific information including:

- Total folders
- Total documents
- Saved credentials
- Document storage usage

### Administrator

Allows administrators to manage user accounts and view basic system statistics.

Administrator functionality is separated using role-based authorization, and administrators are not intended to access users' decrypted private content.

---

## Security Implementation

VaultX applies multiple security mechanisms to protect user accounts and private information.

### BCrypt Password Hashing

User account passwords are hashed using BCrypt before being stored in the database.

Plain-text login passwords are therefore not stored directly.

### JWT Authentication

After successful authentication, the backend issues a JSON Web Token (JWT).

The token is used by the frontend when accessing protected API endpoints.

### Role-Based Authorization

The system supports **User** and **Administrator** roles.

Authorization rules restrict access to functionality based on the authenticated user's role.

### AES-GCM Encryption

AES-GCM encryption is used to protect sensitive stored information, including protected credential data and private document content.

### SHA-256 Integrity Verification

A SHA-256 hash is generated for uploaded documents.

The stored hash can be used to verify document integrity and detect whether the stored document has been unexpectedly modified.

### User Data Ownership

Backend authorization checks ensure that authenticated users can access only resources associated with their own account.

### Private Document Storage

Private documents are handled through protected server-side storage rather than being intentionally exposed as public frontend resources.

---

## API Documentation

Swagger/OpenAPI is included with the ASP.NET Core backend.

Swagger can be used during development and testing to inspect and test REST API endpoints for:

- Authentication
- Profile Management
- Folder Management
- Document Management
- Credential Vault
- Dashboard
- Administrator User Management

---

## Database

VaultX uses **SQL Server** with **Entity Framework Core** for data persistence.

The core entities are:

- Users
- Folders
- Documents
- Password Credentials

The primary relationships are:

- One User can have many Folders
- One Folder can contain many Documents
- One User can have many Password Credentials

These relationships ensure that stored resources remain associated with the appropriate user account.

---

## ER Diagram

The following Entity Relationship Diagram represents the core database entities and relationships used by the VaultX Personal Digital Vault.

![VaultX Personal Digital Vault ER Diagram](vaultx-er-diagram.png)

---

## Project Scope

VaultX focuses on secure personal document and credential management.

### In Scope

- User registration, login, and logout
- JWT-based secure access
- Personal profile management
- Folder management
- Document upload and management
- Secure credential/password management
- Encryption of sensitive stored data
- Document integrity hash generation
- Search and basic filtering
- Administrator account management
- Administrator dashboard statistics

### Out of Scope

The following features are outside the defined scope of this project:

- Public file sharing
- Cloud storage integration
- Online payments or digital banking
- AI document analysis
- Team collaboration features
- Mobile application development

---

## Development Team

Developed by the **VaultX Development Team** as a university software development project.

---

## Project Status

**Completed**

The core requirements defined for the Personal Digital Vault have been implemented, integrated, and tested.

The application includes a functional frontend, ASP.NET Core Web API backend, SQL Server database integration, security mechanisms, REST API endpoints, and Swagger/OpenAPI documentation.
