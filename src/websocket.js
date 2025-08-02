import SockJS from 'sockjs-client';
import { Client } from '@stomp/stompjs';

let stompClient = null;

export const connect = (onMessageCallback) => {
    const socket = new SockJS('http://localhost:8083/ws');
    stompClient = new Client({
        webSocketFactory: () => socket,
        onConnect: () => {
            console.log('✅ Connected to WebSocket');

            stompClient.subscribe('/topic/game', (message) => {
                const payload = JSON.parse(message.body);
                console.log('📩 Received move: ', payload);
                onMessageCallback(payload);
            });
        },
        onStompError: (frame) => {
            console.error('❌ STOMP error: ', frame.headers['message']);
        }
    });

    stompClient.activate();
};

export const sendMove = (move) => {
    console.log('📤 Sending move: ', move);

    if (stompClient && stompClient.connected) {
        stompClient.publish({
            destination: '/app/move',
            body: JSON.stringify(move),
        });
    } else {
        console.warn('⚠️ WebSocket not connected.');
    }
};

export const disconnect = () => {
    if (stompClient) {
        stompClient.deactivate();
    }
};
