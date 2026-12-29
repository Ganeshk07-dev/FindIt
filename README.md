# FindIt – Smart Lost and Found Platform

**A React-based platform that helps people report, discover, and recover lost and found items.**

FindIt is a web application designed to simplify the process of reporting lost belongings and discovering items reported by others. Users can create accounts, submit lost or found reports, browse listings, search and filter items, and track their own reports through a personal profile.

## Features

- **User Authentication:** Sign up, log in, and log out using the application authentication context.
- **Protected Routes:** Restrict report submission and profile pages to authenticated users.
- **Report Lost Items:** Submit details about missing belongings, including title, category, description, location, date, and contact information.
- **Report Found Items:** Create reports for items found in public places.
- **Browse Items:** Explore available lost and found listings.
- **Search and Filtering:** Search items and filter by type and category.
- **Sorting:** Sort item listings by newest first.
- **Item Details:** View complete information about individual reports.
- **Image Upload:** Attach an optional image to an item report.
- **My Profile:** View account information and statistics for personal reports.
- **Report Tracking:** View your submitted lost and found reports and their resolution status.
- **Resolve and Delete Reports:** Manage your own reports.
- **Persistent Storage:** Save account, session, and item data using browser LocalStorage.
- **Responsive Interface:** Designed to work across desktop and mobile screens.
- **Sample Listings:** Includes sample lost and found items for demonstration.

## Tech Stack

- **Frontend:** React 19, JavaScript
- **Build Tool:** Vite
- **Routing:** React Router DOM
- **Icons:** Lucide React
- **State Management:** React Context API and React Hooks
- **Storage:** Browser LocalStorage
- **Styling:** CSS3

## Project Structure

```text
findit/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar/
│   │   ├── Footer
│   │   ├── ItemCard
│   │   ├── ProtectedRoute
│   │   └── ...
│   ├── context/
│   ├── data/
│   ├── hooks/
│   ├── pages/
│   │   ├── Home
│   │   ├── BrowseItems
│   │   ├── ItemDetails
│   │   ├── ReportLost
│   │   ├── ReportFound
│   │   ├── Login
│   │   ├── SignUp
│   │   ├── Profile
│   │   └── NotFound
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository:

```bash
git clone https://github.com/Ganeshk07-dev/FindIt.git
```

2. Navigate to the project directory:

```bash
cd FindIt
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in your terminal.

### Production Build

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Application Workflow

1. Users create an account or log in.
2. Authenticated users can report lost or found belongings.
3. Submitted reports are stored in browser LocalStorage.
4. Users browse, search, filter, and sort available reports.
5. Selecting an item opens its detailed information page.
6. Users can access their profile to track their submitted reports.
7. Report owners can manage their reports and update their resolution status.

## Storage and Authentication

FindIt currently uses browser LocalStorage for demonstration purposes.

- User account information is stored locally.
- Login sessions are maintained using LocalStorage.
- Item reports are persisted in LocalStorage.
- Data is specific to the browser and device where it is stored.

**Note:** This is a frontend-only implementation. Authentication and LocalStorage are intended for demonstration and learning purposes, not production security. Passwords are currently stored in browser LocalStorage. A secure backend authentication system and shared database are future improvements.

## Future Enhancements

- Backend integration using Node.js and Express.js.
- MongoDB database integration.
- Secure authentication using password hashing and JWT.
- Cloud-based image storage.
- Edit existing reports.
- Notifications for potential item matches.
- Advanced lost and found matching functionality.
- Admin dashboard and report moderation.

## Repository

GitHub: https://github.com/Ganeshk07-dev/FindIt

---

**FindIt – Making lost things easier to find.**