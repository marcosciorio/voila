# Voilà 🍽️

**Home-cooked food from local home chefs.** Voilà is a full-stack web app that connects people with home chefs in their city: users browse chefs by area and cuisine, look at their recipes and chat with them in real time; chefs get their own account to manage their profile and recipes and to answer messages.

University project, Computer Engineering, University of Naples Federico II (2025).

### ▶️ [Live demo](https://marcosciorio.github.io/voila/)

The live demo runs entirely in the browser (see [Demo mode](#demo-mode)). Log in with:

| Role | Email | Password |
|---|---|---|
| User | `user@voila.demo` | `demo1234` |
| Chef | `chef1@voila.demo` | `demo1234` |

Tip: open one tab as the user and one as the chef to see the chat update live in both.

## Screenshots

| | |
|---|---|
| ![Welcome](docs/screenshots/01-welcome.jpg) | ![Home](docs/screenshots/02-home.jpg) |
| **Welcome page** | **Choose: become a chef or explore** |
| ![Explore](docs/screenshots/04-explore.jpg) | ![Chef profile](docs/screenshots/05-chef-profile.jpg) |
| **Explore chefs, search and filter by area and cuisine** | **Chef profile** |
| ![Recipes](docs/screenshots/06-recipes.jpg) | ![Chat](docs/screenshots/07-chat.jpg) |
| **Recipes with photo and video** | **Real-time chat with the chef (Socket.IO)** |
| ![Login](docs/screenshots/03-login.jpg) | ![Chef account](docs/screenshots/08-chef-account.jpg) |
| **Login** | **Chef account: manage profile, recipes and messages** |

## Features

- **Two kinds of account**: users and chefs, each with sign-up, login and an editable profile
- **Explore**: chef cards with free-text search plus filters by area and cuisine
- **Chef profile**: bio, address, recipe list with photo, description and embedded video
- **Recipe management**: chefs add and delete their own recipes
- **Real-time chat** between user and chef with Socket.IO; conversations are stored in MongoDB and the chef has an inbox of all chats
- **Auth**: passwords hashed with bcrypt, JWT tokens, protected routes on the client

## Tech stack

| Layer | Technologies |
|---|---|
| Frontend | React 18, React Router, Tailwind CSS, Vite, Socket.IO client |
| Backend | Node.js, Express, Socket.IO |
| Database | MongoDB with Mongoose (users, chefs with embedded recipes, chats with messages) |
| Auth | bcrypt, JSON Web Tokens |

## Project structure

```
voila/              React frontend (Vite)
  src/pages/        one component per screen
  src/components/   shared UI and the chef chat
  src/demo/         in-browser backend used only by the demo build
voila-backend/      Express + Socket.IO API
  models/           Mongoose schemas: User, Chef, Chat
  server.js         REST routes and chat events
  seed.js           sample chefs and a demo user
```

## Run it locally

Requires Node.js 18+ and MongoDB running on `localhost:27017`.

```bash
# backend
cd voila-backend
npm install
cp .env.example .env        # optional: PORT, MONGO_URI, JWT_SECRET
npm run seed                # sample data (empties the chefs and users collections first)
npm start                   # http://localhost:5002

# frontend, in a second terminal
cd voila
npm install
npm run dev                 # http://localhost:5173
```

The frontend talks to `http://localhost:5002` by default; set `VITE_API_URL` to point it elsewhere.

## Demo mode

GitHub Pages can only host static files, so the live demo is a special build (`npm run build:demo`) where the Express API and Socket.IO are replaced by small in-browser fakes in [`voila/src/demo/`](voila/src/demo). They answer the same routes as the real server and keep the data in `localStorage`, so everything you do in the demo stays in your browser. The GitHub Actions workflow in `.github/workflows/deploy-demo.yml` builds and publishes it on every push to `main`.

## Author

**Marco Sciorio** · [LinkedIn](https://www.linkedin.com/in/marco-sciorio-107a3a328) · [GitHub](https://github.com/marcosciorio)
