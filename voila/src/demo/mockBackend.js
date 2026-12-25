// Demo mode only (npm run build:demo): a fake Voilà backend that runs in the
// browser, so the app can be hosted as a static site (GitHub Pages).
// It answers the same REST routes as voila-backend/server.js and keeps its
// data in localStorage. The real app uses Express + MongoDB + Socket.IO.
import chefsData from '../data/chefsData.json';
import { API_URL } from '../config';

const DB_KEY = 'voila-demo-db';
const DEMO_PASSWORD = 'demo1234';
const BASE = import.meta.env.BASE_URL;

const newId = () =>
    Date.now().toString(16) + Math.random().toString(16).slice(2, 10);
const img = (src) => (src && src.startsWith('/demo/') ? BASE + src.slice(1) : src);

function seed() {
    const chefs = chefsData.map(({ id, image, recipes, ...rest }) => ({
        ...rest,
        _id: `chef${id}`,
        email: `chef${id}@voila.demo`,
        password: DEMO_PASSWORD,
        image_profilo: img(rest.image_profilo),
        main_image: img(image),
        recipes: recipes.map((r) => ({ ...r, image: img(r.image), _id: newId() })),
    }));
    const users = [{
        _id: 'user1',
        email: 'user@voila.demo',
        password: DEMO_PASSWORD,
        name: 'Demo User',
        image_profilo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330',
        address: 'Via Toledo 1',
        zone: 'Napoli',
    }];
    return { chefs, users, chats: [] };
}

export function loadDb() {
    try {
        const saved = JSON.parse(localStorage.getItem(DB_KEY));
        if (saved) return saved;
    } catch { /* corrupted: start again */ }
    const db = seed();
    saveDb(db);
    return db;
}

export function saveDb(db) {
    localStorage.setItem(DB_KEY, JSON.stringify(db));
}

export function resetDemo() {
    localStorage.removeItem(DB_KEY);
    localStorage.removeItem('authToken');
}

const json = (status, body) =>
    new Response(typeof body === 'string' ? body : JSON.stringify(body), {
        status,
        headers: { 'Content-Type': 'application/json' },
    });

const fakeToken = (id) => `demo-token.${id}.${Date.now()}`;

// [method, pattern, handler(db, params, body) -> [status, body]]
const routes = [
    ['GET', /^\/api\/users$/, (db) => [200, db.users]],
    ['GET', /^\/api\/users\/([^/]+)$/, (db, [id]) => {
        const user = db.users.find((u) => u._id === id);
        return user ? [200, user] : [404, { message: 'Utente non trovato.' }];
    }],
    ['POST', /^\/api\/register-user$/, (db, _, body) => {
        if (db.users.some((u) => u.email === body.email)) return [409, { message: "L'email è già in uso." }];
        const user = { ...body, _id: newId() };
        db.users.push(user);
        return [201, { message: 'Utente creato con successo!', user }];
    }],
    ['PUT', /^\/api\/users\/([^/]+)$/, (db, [id], body) => {
        const user = db.users.find((u) => u._id === id);
        if (!user) return [404, { message: 'Utente non trovato.' }];
        Object.assign(user, body);
        return [200, { message: 'Dettagli utente aggiornati con successo!', user }];
    }],
    ['POST', /^\/api\/login-user$/, (db, _, { email, password }) => {
        const user = db.users.find((u) => u.email === email && u.password === password);
        return user ? [200, { token: fakeToken(user._id), userId: user._id }] : [401, { error: 'Credenziali non valide.' }];
    }],
    ['GET', /^\/api\/chefs$/, (db) => [200, db.chefs]],
    ['GET', /^\/api\/chefs\/([^/]+)$/, (db, [id]) => {
        const chef = db.chefs.find((c) => c._id === id);
        return chef ? [200, chef] : [404, { message: 'Chef non trovato.' }];
    }],
    ['POST', /^\/api\/chefs$/, (db, _, body) => {
        if (db.chefs.some((c) => c.email === body.email)) return [409, { message: "L'email è già in uso." }];
        const chef = { reviews: 0, recipes: [], ...body, _id: newId() };
        db.chefs.push(chef);
        return [201, { message: 'Chef creato con successo!', chef }];
    }],
    ['PUT', /^\/api\/chefs\/([^/]+)\/recipes$/, (db, [id], { recipe }) => {
        if (!recipe || !recipe.title || !recipe.image || !recipe.description) {
            return [400, { message: 'Tutti i campi della ricetta sono obbligatori!' }];
        }
        const chef = db.chefs.find((c) => c._id === id);
        if (!chef) return [404, { message: 'Chef non trovato.' }];
        chef.recipes.push({ ...recipe, _id: newId() });
        return [200, { message: 'Ricetta aggiunta con successo!', chef }];
    }],
    ['PUT', /^\/api\/chefs\/([^/]+)$/, (db, [id], body) => {
        const chef = db.chefs.find((c) => c._id === id);
        if (!chef) return [404, { message: 'Chef non trovato.' }];
        Object.assign(chef, body);
        return [200, { message: 'Dettagli chef aggiornati con successo!', chef }];
    }],
    ['DELETE', /^\/api\/chefs\/([^/]+)\/recipes\/([^/]+)$/, (db, [chefId, recipeId]) => {
        const chef = db.chefs.find((c) => c._id === chefId);
        if (!chef) return [404, { message: 'Chef non trovato.' }];
        const i = chef.recipes.findIndex((r) => r._id === recipeId);
        if (i === -1) return [404, { message: 'Ricetta non trovata.' }];
        chef.recipes.splice(i, 1);
        return [200, { message: 'Ricetta eliminata con successo!', chef }];
    }],
    ['POST', /^\/api\/login-chef$/, (db, _, { email, password }) => {
        const chef = db.chefs.find((c) => c.email === email && c.password === password);
        return chef ? [200, { token: fakeToken(chef._id), chefId: chef._id }] : [401, { error: 'Credenziali non valide.' }];
    }],
    ['GET', /^\/api\/chats\/([^/]+)$/, (db, [conversationId]) => {
        const chat = db.chats.find((c) => c.conversationId === conversationId);
        return chat ? [200, chat] : [404, { message: 'Chat non trovata.' }];
    }],
    ['GET', /^\/api\/chef-chats\/([^/]+)$/, (db, [chefId]) => {
        const chats = db.chats.filter((c) => c.chefId === chefId);
        return [200, chats.map((chat) => {
            const user = db.users.find((u) => u._id === chat.userId);
            return {
                chat,
                user_name: user ? user.name : 'Utente sconosciuto',
                user_profile: user ? user.image_profilo : null,
            };
        })];
    }],
];

// Saves a chat message, as the Socket.IO handlers in server.js do.
export function storeMessage({ conversationId, sender, receiver, text }, fromUser) {
    if (!conversationId || !sender || !receiver || !text) return null;
    const db = loadDb();
    let chat = db.chats.find((c) => c.conversationId === conversationId);
    if (!chat) {
        chat = {
            _id: newId(),
            conversationId,
            userId: fromUser ? sender : receiver,
            chefId: fromUser ? receiver : sender,
            messages: [],
            createdAt: new Date().toISOString(),
        };
        db.chats.push(chat);
    }
    const message = { _id: newId(), sender, receiver, text, createdAt: new Date().toISOString() };
    chat.messages.push(message);
    saveDb(db);
    return message;
}

export function installDemo() {
    const realFetch = window.fetch.bind(window);
    window.fetch = async (input, init = {}) => {
        const url = typeof input === 'string' ? input : input.url;
        if (!url.startsWith(API_URL)) return realFetch(input, init);

        const path = url.slice(API_URL.length).split('?')[0];
        const method = (init.method || 'GET').toUpperCase();
        const body = init.body ? JSON.parse(init.body) : {};
        await new Promise((r) => setTimeout(r, 120)); // feel like a network call

        for (const [m, pattern, handler] of routes) {
            const match = m === method && path.match(pattern);
            if (!match) continue;
            const db = loadDb();
            const [status, res] = handler(db, match.slice(1), body);
            saveDb(db);
            return json(status, res);
        }
        return json(404, { message: `Demo: route non trovata (${method} ${path})` });
    };
}
