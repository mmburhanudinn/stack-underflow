# Stack Underflow 🧠💬

Stack Underflow is a lightweight, frontend-only Q&A web application inspired by Stack Overflow.  
This project is built as a **Single Page Application (SPA)** using **React + TypeScript + Material UI**, with all data managed locally (no backend).

---

## 🚀 Features

- Mocked authentication (login & logout)
- Protected routes
- View list of questions
- View question detail
- Create, edit, and close own questions
- Question status flow: `open → answered → closed`
- Add and edit comments (owner-only)
- Inline editing for questions and comments
- Data persistence using `localStorage`
- Responsive UI with Material UI

---

## 🛠 Tech Stack

- **React**
- **TypeScript**
- **Material UI (MUI)**
- **React Router**
- **Context API**
- **LocalStorage**

---

## 📦 Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/your-username/stack-underflow.git
cd stack-underflow
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the application

```bash
npm run dev
```

🧩 Application Flow

- User logs in using any username and password
- Login state is stored in memory (cleared on refresh)
- Authenticated users can:
1. View questions
2. Create new questions
3. Edit or close their own questions
4. Add and edit their own comments

- All questions and comments are stored in localStorage
- Logout clears the user state and redirects to login

## 🧠 Approach & Design Decisions

### State Management

#### AuthContext
- Manages logged-in user state
- Handles login and logout actions
- Authentication state is stored in memory and cleared on page refresh

#### QuestionContext
- Manages questions and comments data
- Handles create, update, and status changes
- Syncs application state with `localStorage` for persistence

---

### Routing
- Uses **React Router**
- Protected routes implemented using a `PrivateRoute` component
- Login page is publicly accessible
- Authenticated routes are only accessible after login

---

### UI & UX
- Built using **Material UI** for consistent and responsive design
- Inline editing for questions and comments to keep users in context
- AppBar displays logged-in username and logout action
- Conditional UI rendering based on:
  - Question ownership
  - Comment ownership
  - Question status (`open`, `answered`, `closed`)

---

### Permissions
Only the author can:
- Edit their own questions
- Close their own questions
- Edit their own comments

Additional rules:
- Comments cannot be added or edited once a question is closed

---

## ⚠️ Assumptions & Known Limitations

### Assumptions
- Authentication is mocked and not secure
- Username uniqueness is not enforced
- Time and date values are generated on the client side

---

### Limitations
- No backend or real authentication
- No pagination or search functionality
- No role-based access control
- Data is lost if `localStorage` is cleared
- No optimistic error handling (since there are no API calls)

---

## 🧪 Possible Improvements
- Add delete functionality for questions and comments
- Add confirmation dialogs for close and delete actions
- Add snackbar notifications for user feedback
- Improve accessibility (ARIA labels)
- Add sorting and filtering for questions
- Add unit tests

---

## 👤 Author

**Muhammad Burhanudin**  
Frontend / Fullstack Engineer
