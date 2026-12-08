# Contact App — Week 18

A simple contact management app built with **React + Vite**.  
Supports full CRUD over a local JSON Server API, search, bulk select/delete, and confirmation modals.

> تمرین هفته هجدهم — علی خلیلی

---

## Features

- Add / edit / delete contacts
- Bulk select & delete
- Live search (name, last name, email)
- Form validation with **Yup** + **react-hook-form**
- Confirmation modal before save / delete
- Animated list items
- Dark theme UI

---

## Tech Stack

| Layer            | Library                          |
|------------------|----------------------------------|
| UI               | React 19                         |
| Build            | Vite 8                           |
| Forms            | react-hook-form                  |
| Validation       | Yup + @hookform/resolvers        |
| State            | useReducer + Context API         |
| Fake API         | json-server                      |
| Process manager  | concurrently                     |

---

## Project Structure

```
src/
├── actions/           # Action creators for the reducer
├── components/
│   ├── ui/
│   │   └── Input.jsx  # Reusable form input
│   ├── ContactForm.jsx
│   ├── ContactItem.jsx
│   ├── Contacts.jsx
│   ├── ContactsList.jsx
│   ├── Header.jsx
│   └── Modal.jsx
├── constants/         # Field definitions for the form
├── context/           # ContactProvider + reducer
├── schemas/           # Yup validation schemas
├── services/          # API helpers (fetch / create / update / delete)
├── App.jsx
├── global.css
└── main.jsx
```

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the app (API + frontend together)

```bash
npm start
```

This starts:

- **json-server** on `http://localhost:3001`
- **Vite dev server** (usually `http://localhost:5173`)

### Alternative scripts

| Command           | Description                     |
|-------------------|---------------------------------|
| `npm run dev`     | Only frontend                   |
| `npm run server`  | Only json-server                |
| `npm start`       | Both at the same time           |

---

## Form Validation

Validation lives in `src/schemas/contactSchema.js` and is wired to the form through `yupResolver`:

```js
const { register, handleSubmit, formState: { errors } } = useForm({
  resolver: yupResolver(contactSchema),
  mode: "onBlur",
});
```

Rules:

- **name / lastName** — required, min 2 characters
- **email** — required, valid email format
- **phoneNumber** — required, 7–15 digits (optional leading `+`)

---

## Reusable Components

- **`Input`** (`components/ui/Input.jsx`) — generic text field that accepts `register` from react-hook-form and shows an error message.
- **`ContactForm`** — self-contained form; receives `defaultValues`, `onValidSubmit`, `isEditing`, `loading`.
- **`Modal`** — confirmation dialog used for both save and delete actions.
- **`ContactsList` / `ContactItem`** — presentational list components controlled by props.

---

## API

Base URL: `http://localhost:3001/contacts`

| Method | Endpoint        | Description          |
|--------|-----------------|----------------------|
| GET    | `/contacts`     | List all contacts    |
| POST   | `/contacts`     | Create a contact     |
| PUT    | `/contacts/:id` | Update a contact     |
| DELETE | `/contacts/:id` | Delete a contact     |

Seed data is in `db.json`.

---

## Notes

- Make sure port **3001** is free before running `npm start`.
- The form only opens the confirmation modal after Yup validation succeeds.
- Edit mode pre-fills the form via `defaultValues` and resets when you cancel or finish saving.
