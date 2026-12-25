require('dotenv').config();
// Importa le librerie necessarie
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcrypt');
const http = require('http');
const { Server } = require('socket.io');
const jwt = require('jsonwebtoken');
const Chef = require('./models/Chef');
const User = require('./models/User');
const Chat = require('./models/Chat'); 
const app = express();
const server = http.createServer(app); // Usa HTTP server per Socket.IO
const io = new Server(server, {
    cors: {
        origin: "*", 
        methods: ["GET", "POST"]
    }
});

const PORT = process.env.PORT || 5002;
const SECRET_KEY = process.env.JWT_SECRET || 'dev_secret_change_me';

// Middleware
app.use(cors());
app.use(express.json());

// Connessione a MongoDB
mongoose
    .connect(process.env.MONGO_URI || 'mongodb://localhost/voila')
    .then(() => console.log('✅ Connesso a MongoDB'))
    .catch((err) => console.error('Errore di connessione:', err));

// ==========================
//         USERS
// ==========================

// 📥 GET: Ottieni tutti gli utenti
app.get('/api/users', async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (error) {
        res.status(500).send('Errore nel recupero degli utenti.');
    }
});

// 📥 GET: Ottieni un utente specifico per ID
app.get('/api/users/:id', async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: 'Utente non trovato.' });
        }
        res.json(user);
    } catch (error) {
        res.status(500).send('Errore nel recupero dell\'utente.');
    }
});

// 📤 POST: Registra un nuovo utente con email unica e password hashata
app.post('/api/register-user', async (req, res) => {
    const { email, password, ...rest } = req.body;

    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ message: "L'email è già in uso." });
        }

        // Cripta la password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Salva il nuovo utente
        const newUser = new User({ email, password: hashedPassword, ...rest });
        await newUser.save();
        res.status(201).json({ message: 'Utente creato con successo!', user: newUser });
    } catch (error) {
        res.status(500).send('Errore durante la creazione dell\'utente.');
    }
});

// 📥 PUT: Modifica i dettagli di un utente esistente
app.put('/api/users/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const updatedData = req.body;
        const user = await User.findByIdAndUpdate(id, updatedData, { new: true });

        if (!user) {
            return res.status(404).json({ message: 'Utente non trovato.' });
        }

        res.status(200).json({ message: 'Dettagli utente aggiornati con successo!', user });
    } catch (error) {
        res.status(500).send('Errore durante la modifica dei dettagli utente.');
    }
});

// 📥 POST: Login utente
app.post('/api/login-user', async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ error: 'Credenziali non valide.' });
        }

        // Confronta la password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ error: 'Credenziali non valide.' });
        }

        // Genera il token JWT
        const token = jwt.sign({ id: user._id }, SECRET_KEY, { expiresIn: '1h' });
        res.json({ token, userId: user._id });
    } catch (error) {
        res.status(500).send('Errore durante il login.');
    }
});

// ==========================
//         CHEFS
// ==========================

// 📥 GET: Ottieni tutti gli chef
app.get('/api/chefs', async (req, res) => {
    try {
        const chefs = await Chef.find();
        res.json(chefs);
    } catch (error) {
        res.status(500).send('Errore nel recupero degli chef.');
    }
});

// 📥 GET: Ottieni uno chef specifico per ID
app.get('/api/chefs/:id', async (req, res) => {
    try {
        const chef = await Chef.findById(req.params.id);
        if (!chef) {
            return res.status(404).json({ message: 'Chef non trovato.' });
        }
        res.json(chef);
    } catch (error) {
        res.status(500).send('Errore nel recupero dello chef.');
    }
});

// 📤 POST: Registra un nuovo chef con email unica e password hashata
app.post('/api/chefs', async (req, res) => {
    const { email, password, ...rest } = req.body;

    try {
        const existingChef = await Chef.findOne({ email });
        if (existingChef) {
            return res.status(409).json({ message: "L'email è già in uso." });
        }

        // Cripta la password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Salva il nuovo chef
        const newChef = new Chef({ email, password: hashedPassword, ...rest });
        await newChef.save();
        res.status(201).json({ message: 'Chef creato con successo!', chef: newChef });
    } catch (error) {
        res.status(500).send('Errore durante la creazione dello chef.');
    }
});

// 📥 PUT: Modifica i dettagli di uno chef esistente
app.put('/api/chefs/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const updatedData = req.body;
        const chef = await Chef.findByIdAndUpdate(id, updatedData, { new: true });

        if (!chef) {
            return res.status(404).json({ message: 'Chef non trovato.' });
        }

        res.status(200).json({ message: 'Dettagli chef aggiornati con successo!', chef });
    } catch (error) {
        res.status(500).send('Errore durante la modifica dei dettagli chef.');
    }
});

// 📥 POST: Login chef
app.post('/api/login-chef', async (req, res) => {
    const { email, password } = req.body;

    try {
        const chef = await Chef.findOne({ email });
        if (!chef) {
            return res.status(401).json({ error: 'Credenziali non valide.' });
        }

        // Confronta la password
        const isPasswordValid = await bcrypt.compare(password, chef.password);
        if (!isPasswordValid) {
            return res.status(401).json({ error: 'Credenziali non valide.' });
        }

        // Genera il token JWT
        const token = jwt.sign({ id: chef._id }, SECRET_KEY, { expiresIn: '1h' });
        res.json({ token, chefId: chef._id });
    } catch (error) {
        res.status(500).send('Errore durante il login.');
    }
});

// 📤 PUT: Aggiungi una ricetta a uno chef
app.put('/api/chefs/:id/recipes', async (req, res) => {
    const { id } = req.params;
    const { recipe } = req.body;

    if (!recipe || !recipe.title || !recipe.image || !recipe.description) {
        return res.status(400).json({ message: "Tutti i campi della ricetta sono obbligatori!" });
    }

    try {
        // Trova lo chef per ID
        const chef = await Chef.findById(id);
        if (!chef) {
            return res.status(404).json({ message: 'Chef non trovato.' });
        }

        // Aggiungi la nuova ricetta
        chef.recipes.push(recipe);

        // Salva lo chef aggiornato
        await chef.save();

        res.status(200).json({
            message: 'Ricetta aggiunta con successo!',
            chef
        });
    } catch (error) {
        console.error('Errore durante l\'aggiunta della ricetta:', error);
        res.status(500).json({ message: 'Errore durante l\'aggiunta della ricetta.' });
    }
});

// 📤 DELETE: Elimina una ricetta di uno chef
app.delete('/api/chefs/:chefId/recipes/:recipeId', async (req, res) => {
    const { chefId, recipeId } = req.params;

    try {
        // Trova lo chef per ID
        const chef = await Chef.findById(chefId);
        if (!chef) {
            return res.status(404).json({ message: 'Chef non trovato.' });
        }

        // Trova e rimuovi la ricetta dall'array
        const recipeIndex = chef.recipes.findIndex((recipe) => recipe._id.toString() === recipeId);
        if (recipeIndex === -1) {
            return res.status(404).json({ message: 'Ricetta non trovata.' });
        }

        chef.recipes.splice(recipeIndex, 1);

        // Salva lo chef aggiornato
        await chef.save();

        res.status(200).json({
            message: 'Ricetta eliminata con successo!',
            chef
        });
    } catch (error) {
        console.error('Errore durante l\'eliminazione della ricetta:', error);
        res.status(500).json({ message: 'Errore durante l\'eliminazione della ricetta.' });
    }
});

// ==========================
//         CHAT
// ==========================

// 📥 GET: Ottieni una chat per conversationId
app.get('/api/chats/:conversationId', async (req, res) => {
    try {
        const { conversationId } = req.params;
        const chat = await Chat.findOne({ conversationId });
        if (!chat) {
            return res.status(404).json({ message: 'Chat non trovata.' });
        }
        chat.messages.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        res.json(chat);
    } catch (error) {
        console.error("Errore nel recupero della chat:", error);
        res.status(500).json({ message: 'Errore nel recupero della chat.' });
    }
});

// 📥 GET: Ottieni tutte le chat dello chef
app.get('/api/chef-chats/:chefId', async (req, res) => {
    try {
        const { chefId } = req.params;
        if (!chefId) {
            return res.status(400).json({ message: 'chefId è richiesto.' });
        }

        const chats = await Chat.find({ chefId }).sort({ "messages.createdAt": -1 });
        const userIds = chats.map(chat => chat.userId);
        const users = await User.find({ _id: { $in: userIds } });

        const chatsWithUsers = chats.map(chat => {
            const user = users.find(u => u._id.equals(chat.userId));
            return {
                chat,
                user_name: user ? user.name : 'Utente sconosciuto',
                user_profile: user ? user.image_profilo : null
            };
        });

        res.json(chatsWithUsers);
    } catch (error) {
        console.error('Errore nel recupero delle chat:', error);
        res.status(500).json({ message: "Errore durante il recupero delle chat."});
    }
});

// // 📤 POST: Invia un messaggio e crea una chat se necessario
// app.post('/api/messages', async (req, res) => {
//     const { conversationId, sender, receiver, text } = req.body;

//     try {
//         let chat = await Chat.findOne({ conversationId });

//         if (!chat) {
//             chat = new Chat({
//                 conversationId,
//                 userId: sender, // Assumiamo che il sender sia l'utente
//                 chefId: receiver, // Assumiamo che il receiver sia lo chef
//                 messages: []
//             });
//         }

//         const newMessage = {
//             sender,
//             receiver,
//             text,
//             createdAt: new Date()
//         };

//         chat.messages.push(newMessage);
//         await chat.save();

//         io.to(conversationId).emit('newMessage', newMessage);

//         res.status(200).json({
//             message: 'Messaggio inviato con successo!',
//             chat
//         });
//     } catch (error) {
//         console.error("Errore durante l'invio del messaggio:", error);
//         res.status(500).json({ message: "Errore durante l'invio del messaggio." });
//     }
// });

// ==========================
//    Socket.IO per la chat
// ==========================
io.on('connection', (socket) => {
    console.log(`Socket connesso: ${socket.id}`);

    socket.on('joinConversation', (conversationId) => {
        socket.join(conversationId);
        console.log(`Socket ${socket.id} si è unito alla conversazione: ${conversationId}`);
    });

    socket.on('sendMessage_fromChef_toUser', async (data) => {
        try {
            const { conversationId, sender, receiver, text } = data;

            if (!conversationId || !sender || !receiver || !text) {
                console.warn("Parametri insufficienti per inviare un messaggio:", data);
                return;
            }

            console.log("Messaggio ricevuto dallo chef:", data);


            let chat = await Chat.findOne({ conversationId });

            if (!chat) {
                chat = new Chat({
                    conversationId,
                    userId: receiver,
                    chefId: sender,
                    messages: []
                });
            }

            const newMessage = {
                sender,
                receiver,
                text,
                createdAt: new Date()
            };

            chat.messages.push(newMessage);
            await chat.save();

            io.to(conversationId).emit('newMessage_fromChef_toUser', newMessage);
            console.log("Messaggio inviato dallo chef:", newMessage);
        } catch (error) {
            console.error("Errore durante l'invio del messaggio:", error);
        }
    });


    socket.on('sendMessage_fromUser_toChef', async (data) => { //ne creo due per gestire la creazione della chat
        try {
            const { conversationId, sender, receiver, text } = data;

            if (!conversationId || !sender || !receiver || !text) {
                console.warn("Parametri insufficienti per inviare un messaggio:", data);
                return;
            }
            console.log("Messaggio ricevuto dall'utente:", data);

            let chat = await Chat.findOne({ conversationId });

            if (!chat) {
                chat = new Chat({
                    conversationId,
                    userId: sender,
                    chefId: receiver,
                    messages: []
                });
            }

            const newMessage = {
                sender,
                receiver,
                text,
                createdAt: new Date()
            };
            
            chat.messages.push(newMessage);
            await chat.save();

            io.to(conversationId).emit('newMessage_fromUser_toChef', newMessage);
            console.log("Messaggio inviato dall'utente:", newMessage);

        } catch (error) {
            console.error("Errore durante l'invio del messaggio:", error);
        }
    });


    socket.on('disconnect', () => {
        console.log(`Socket disconnesso: ${socket.id}`);
    });
});



// Avvia il server
server.listen(PORT, () => {
    console.log(`✅ Server avviato su http://localhost:${PORT}`);
});

