// Demo mode only: stands in for socket.io-client (aliased in vite.config.js).
// Messages go through the fake backend and reach other tabs of the same
// browser via BroadcastChannel, so a user tab and a chef tab can chat live.
import { storeMessage } from './mockBackend';

const channel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('voila-demo-chat') : null;
const sockets = new Set();

function deliver({ room, event, payload }) {
    for (const s of sockets) {
        if (s.rooms.has(room)) (s.handlers[event] || []).forEach((fn) => fn(payload));
    }
}
if (channel) channel.onmessage = (e) => deliver(e.data);

function broadcast(packet) {
    deliver(packet);
    if (channel) channel.postMessage(packet);
}

export function io() {
    const socket = {
        id: Math.random().toString(36).slice(2),
        rooms: new Set(),
        handlers: {},
        on(event, fn) {
            (this.handlers[event] ||= []).push(fn);
            if (event === 'connect') setTimeout(fn, 0);
            return this;
        },
        off(event, fn) {
            this.handlers[event] = fn ? (this.handlers[event] || []).filter((h) => h !== fn) : [];
            return this;
        },
        emit(event, data) {
            if (event === 'joinConversation') {
                this.rooms.add(data);
            } else if (event === 'sendMessage_fromUser_toChef' || event === 'sendMessage_fromChef_toUser') {
                const fromUser = event === 'sendMessage_fromUser_toChef';
                const message = storeMessage(data, fromUser);
                if (message) {
                    broadcast({
                        room: data.conversationId,
                        event: fromUser ? 'newMessage_fromUser_toChef' : 'newMessage_fromChef_toUser',
                        payload: message,
                    });
                }
            }
            return this;
        },
        disconnect() {
            sockets.delete(this);
        },
    };
    sockets.add(socket);
    return socket;
}

export default io;
