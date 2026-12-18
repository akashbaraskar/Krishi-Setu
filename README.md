# 🌾 Krishi Setu

**Krishi Setu** is a farmer--buyer marketplace platform designed to
connect farmers directly with buyers and make agricultural services
easier to access. The application provides role-based registration,
farmer and buyer profiles, marketplace access, equipment rental
information, and government-scheme resources through a responsive web
interface.

> \*\*Project type:\*\* Full-stack web application\\
> \*\*Frontend:\*\* React, Vite, Tailwind CSS\\
> \*\*Backend:\*\* Node.js, Express.js\\
> \*\*Database:\*\* MongoDB Atlas\\
> \*\*Authentication:\*\* Database-backed user registration and OTP
> verification\\
> \*\*Internationalization:\*\* i18next

\---

## 📌 Table of Contents

* [Overview](#-overview)
* [Problem Statement](#-problem-statement)
* [Objectives](#-objectives)
* [Key Features](#-key-features)
* [User Roles](#-user-roles)
* [Technology Stack](#-technology-stack)
* [Application Structure](#-application-structure)
* [Getting Started](#-getting-started)
* [Environment Variables](#-environment-variables)
* [Authentication Flow](#-authentication-flow)
* [Multilingual Support](#-multilingual-support)
* [API Overview](#-api-overview)
* [Database Overview](#-database-overview)
* [Testing](#-testing)
* [Future Enhancements](#-future-enhancements)
* [Contributing](#-contributing)
* [License](#-license)

\---

## 🌱 Overview

Krishi Setu aims to reduce the gap between farmers and buyers by
providing a common digital platform for agricultural interactions.
Farmers can create profiles and present information about their crops,
while buyers can register with their business details and explore
marketplace opportunities.

The platform also brings related agricultural services---such as
equipment rental information and government-scheme resources---into one
application. Its interface is designed to be accessible and supports
multiple Indian languages.

## ❗ Problem Statement

Farmers may face difficulties reaching buyers, finding relevant
agricultural services, and accessing useful information in a convenient
way. Buyers may also find it difficult to discover farmers and
agricultural products through a single, organized platform.

Krishi Setu addresses these challenges by providing a centralized
platform that supports farmer and buyer registration, marketplace
access, equipment rental information, and government-related resources.

## 🎯 Objectives

* Connect farmers and buyers through a common digital platform.
* Provide separate registration and profile experiences for farmers
and buyers.
* Store user information securely in a MongoDB database.
* Support OTP-based verification for account authentication workflows.
* Make agricultural information more accessible through a multilingual
interface.
* Organize marketplace, equipment rental, and government-resource
sections in one application.
* Provide a responsive and user-friendly experience.

## ✨ Key Features

### 1\. Role-based Registration

Users can register as either a **Farmer** or a **Buyer**. The
application collects information relevant to the selected user type.

### 2\. Farmer Profile

Farmer registration/profile information can include:

* Full name
* Email address
* Mobile number
* Location
* Land size
* Crops grown
* Aadhaar-related field, where required by the application's current
implementation

### 3\. Buyer Registration and Profile

Buyer information can include:

* Contact name
* Email address
* Mobile number
* Company name
* Business type
* GST number

### 4\. Marketplace

The marketplace section provides the foundation for connecting farmers
and buyers and discovering agricultural products or opportunities.

### 5\. Equipment Rental

A dedicated section presents agricultural equipment rental information,
helping users discover equipment-related services.

### 6\. Government Resources

A dedicated section brings government-scheme and agriculture-related
information together for easier access.

### 7\. OTP Verification

The authentication workflow supports verification using an email address
or mobile number. OTP records are managed by the backend, with expiry
and verification status handled by the application.

**Security note:** OTP delivery depends on the email/SMS provider
configuration used by the project. Never commit provider credentials,
OTP secrets, or database credentials to source control.

### 8\. Multilingual Interface

The application uses i18next for language support. The project has
included locale resources for languages such as:

* English
* Hindi
* Marathi
* Gujarati
* Bengali
* Tamil
* Telugu
* Kannada
* Punjabi
* Odia
* Malayalam

The languages actually exposed in the language selector depend on the
current frontend configuration.

### 9\. Responsive User Interface

The React frontend uses Tailwind CSS to build a layout that adapts to
different screen sizes.

\---

## 👥 User Roles

\---

Role                                Main capabilities

\---

Farmer                              Register, maintain farmer details,
provide location and crop
information, and access marketplace
and agricultural service sections.

Buyer                               Register with business details,
maintain buyer information, and
access marketplace features.
---

Access to individual actions should be controlled by the authentication
and role checks implemented by the backend.

## 🧰 Technology Stack

\---

Layer                               Technologies

\---

Frontend                            React, Vite, JavaScript

Styling                             Tailwind CSS

Backend                             Node.js, Express.js

Database                            MongoDB Atlas, Mongoose (if used in
the current backend)

Authentication                      OTP-based verification and
database-backed user records

Internationalization                i18next, react-i18next

API communication                   Fetch API or Axios, depending on
the component

Development tools                   VS Code, npm, Postman / Thunder
Client, Git
---

\---

## 📁 Application Structure

The exact folder names may vary by version. The application is organized
around a frontend and backend:

``` text
Krishi-Setu/
│
├── client/                       # React + Vite frontend
│   ├── public/
│   └── src/
│       ├── components/           # Shared UI components
│       ├── pages/                # Application pages and views
│       ├── context/              # Authentication context
│       ├── locales/              # Translation resources
│       ├── services/             # API helpers, if configured
│       ├── App.jsx
│       └── main.jsx
│
├── server/                       # Express backend
│   ├── config/                   # Database/configuration
│   ├── models/                   # MongoDB models
│   ├── routes/                   # API routes
│   ├── controllers/              # Request handlers
│   ├── middleware/               # Authentication/validation
│   └── server.js                 # Backend entry point
│
├── .gitignore
└── README.md
```

This is a representative structure for documentation; use the actual
directory and file names in your repository.

\---

## 🚀 Getting Started

### Prerequisites

Install the following before running the project:

* [Node.js](https://nodejs.org/) (LTS recommended)
* npm (included with Node.js)
* MongoDB Atlas account or a reachable MongoDB instance
* Git
* A code editor such as Visual Studio Code

### 1\. Clone the repository

``` bash
git clone <YOUR\_GITHUB\_REPOSITORY\_URL>
cd Krishi-Setu
```

Replace the repository URL with your actual GitHub repository URL.

### 2\. Install frontend dependencies

Open a terminal in the frontend directory:

``` bash
cd client
npm install
```

### 3\. Configure the frontend

Create a `.env` file in the frontend directory if the frontend reads its
API URL from an environment variable.

Example:

``` env
VITE\_API\_URL=http://localhost:4000
```

Use the exact variable name expected by your frontend code. Vite only
exposes client-side environment variables prefixed with `VITE\_`; do not
put secrets in frontend environment files.

### 4\. Start the frontend

``` bash
npm run dev
```

Vite will print the local development URL in the terminal. Open that URL
in your browser.

### 5\. Install backend dependencies

Open another terminal:

``` bash
cd server
npm install
```

### 6\. Configure the backend

Create a `.env` file in the backend directory. See the [Environment
Variables](#-environment-variables) section and match the names to the
variables read by your backend.

### 7\. Start the backend

Use the script defined in the backend `package.json`. Common examples
are:

``` bash
npm run dev
```

or:

``` bash
npm start
```

If neither script exists, check the `scripts` section of
`server/package.json` and use the configured entry point.

### 8\. Verify the application

* Confirm that the backend starts without database connection errors.
* Confirm that the frontend can reach the backend API.
* Register a test farmer and a test buyer.
* Verify the OTP workflow using the configured email/SMS provider.
* Check that profile information is saved and retrieved from MongoDB.
* Try the language selector and the main application sections.

\---

## 🔐 Environment Variables

The following is an example configuration guide, not a guarantee of the
exact variable names used in every version of the project. Check the
backend source code and use the names it actually reads.

### Backend `.env` example

``` env
PORT=4000
MONGODB\_URI=your\_mongodb\_connection\_string
CLIENT\_URL=http://localhost:5173

# Configure only if your implementation uses an email provider
EMAIL\_USER=your\_email\_address
EMAIL\_PASS=your\_email\_provider\_app\_password

# Configure only if your implementation uses an SMS provider
SMS\_PROVIDER\_API\_KEY=your\_sms\_provider\_api\_key
```

### Frontend `.env` example

``` env
VITE\_API\_URL=http://localhost:4000
```

**Important:**

* Never commit `.env` files to GitHub.
* Add `.env` to `.gitignore`.
* Do not expose MongoDB credentials, email passwords, SMS API keys, or
JWT secrets in frontend code.
* Use provider-issued credentials and follow the provider's security
requirements.
* If your project uses different variable names, follow the names in
the source code.

\---

## 🔑 Authentication Flow

The application's authentication workflow is designed around registered
users and OTP verification.

1. A user selects the appropriate registration or login flow.
2. The frontend collects the required identifier and user information.
3. The backend validates the request and checks the user record in
MongoDB.
4. For OTP verification, the backend creates an OTP record associated
with the identifier and delivery channel.
5. The OTP is sent through the configured email or SMS service.
6. The user submits the OTP.
7. The backend checks the OTP, its expiry, and its verification status.
8. After successful verification, the application continues the
relevant authentication flow and loads the appropriate user profile.

The backend should enforce OTP expiry, attempt limits, and authorization
checks. Never trust a user role or verification result supplied only by
the frontend.

\---

## 🌐 Multilingual Support

Krishi Setu uses i18next to manage translated interface text.

Typical locale resources are organized by language, for example:

``` text
locales/
├── en/
│   └── translation.json
├── hi/
│   └── translation.json
├── mr/
│   └── translation.json
├── gu/
│   └── translation.json
└── ...
```

To add or update a translation:

1. Open the relevant language resource file.
2. Add the same translation keys used by the default language.
3. Provide the translated text.
4. Confirm that the language is registered in the i18next configuration
and available in the language selector.
5. Test important pages in that language to check layout and text
rendering.

\---

## 🔌 API Overview

The Express backend provides the API layer used by the frontend. The
exact routes and HTTP methods should be taken from the current backend
route files.

Typical API responsibilities include:

\---

Area                                Responsibility

\---

Authentication                      Registration, OTP generation, OTP
verification, and login-related
operations

Farmer                              Create and retrieve farmer profile
information

Buyer                               Create and retrieve buyer profile
information

Marketplace                         Marketplace data and related
operations

Equipment                           Equipment rental information

## Government                          Government-resource information

For exact endpoint paths, request bodies, and response formats, refer to
the backend's route and controller files. Test API requests using
Postman or Thunder Client.

\---

## 🗄️ Database Overview

Krishi Setu uses MongoDB to persist application data.

The user data model may contain fields such as:

\---

Field                               Purpose

\---

`name`                              User's name

`email`                             Email identifier

`phone`                             Mobile number

`password`                          Stored password hash, if password
authentication is enabled

`userType`                          Farmer or buyer

`location`                          Farmer's location

`landSize`                          Farmer's land size

`crops`                             Crop information

`companyName`                       Buyer's company

`businessType`                      Buyer's business category

`gstNumber`                         Buyer's GST details

## `registeredAt`                      Registration timestamp

An OTP record may contain an identifier, OTP value or hash, delivery
channel, creation time, expiry time, and verification status.

The actual schema is defined by the backend models. Sensitive values
should be protected, and passwords should be hashed rather than stored
as plain text.

\---

## 🧪 Testing

Before presenting or deploying the project, test the following
workflows:

* \[ ] Frontend starts successfully.
* \[ ] Backend starts successfully.
* \[ ] MongoDB connection works.
* \[ ] Farmer registration works.
* \[ ] Buyer registration works.
* \[ ] Duplicate email/mobile handling works as intended.
* \[ ] Email OTP flow works with valid and invalid OTPs.
* \[ ] SMS OTP flow works when an SMS provider is configured.
* \[ ] Expired OTPs are rejected.
* \[ ] Farmer profile data is saved and loaded correctly.
* \[ ] Buyer profile data is saved and loaded correctly.
* \[ ] Marketplace page loads.
* \[ ] Equipment rental section loads.
* \[ ] Government resources section loads.
* \[ ] Language switching works.
* \[ ] Layout works on desktop and mobile.
* \[ ] Unauthorized users cannot access protected operations.

Use Postman or Thunder Client for backend API testing and the browser
developer tools for frontend debugging.

\---

## 🔮 Future Enhancements

Potential improvements for future versions include:

* Live farmer-to-buyer product listings and direct enquiries.
* Product search, filters, and location-based discovery.
* Secure online payments and order tracking.
* Real-time chat between farmers and buyers.
* Equipment booking, availability, and rental management.
* Verified government-scheme information and eligibility guidance.
* Weather updates and crop-related notifications.
* Improved accessibility and voice-based navigation.
* Stronger account security, rate limiting, and audit logs.
* Deployment with production monitoring and automated testing.

\---

## 🤝 Contributing

Contributions and suggestions are welcome.

1. Fork the repository.
2. Create a feature branch:

&#x20;   ``` bash
    git checkout -b feature/your-feature-name
    ```

3. Make focused changes and test them.
4. Commit your changes:

&#x20;   ``` bash
    git add .
    git commit -m "Add: describe your change"
    ```

5. Push the branch:

&#x20;   ``` bash
    git push origin feature/your-feature-name
    ```

6. Open a Pull Request with a clear description of the changes.

\---

## 👨‍💻 Author

**Akash Baraskar**

B.Tech -- Computer Science and Information Technology

GitHub: https://github.com/akashbaraskar  
LinkedIn: https://www.linkedin.com/in/akash-baraskar-12875323b/ 

\---

## 📄 License

No license has been specified yet. If you intend to make this project
open source, add a license file (for example, an MIT License) and update
this section accordingly.

\---

```{=html}
<p align="center">
```

`<strong>`{=html}Krishi Setu --- Connecting Farmers, Buyers, and
Agricultural Opportunities 🌾`</strong>`{=html}

```{=html}
</p>
```

