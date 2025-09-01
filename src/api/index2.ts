import axios from "axios";

export function openai(data) {
    return axios({
        method: 'post',
        url: 'http://127.0.0.1/api/v1/chats_openai/f26e8898562611f09d0f92778ce812af/chat/completions',
        data: {
            model: "model",
            messages: [{ role: "user", content: data }],
        
        },

       responseType: 'stream',
        headers: { 'Authorization': 'Bearer ragflow-BiMDE4MTA0NTJmMjExZjA5NDg0YmUzYT' },
    });
}

export async function openai2(data) {
    const response = await fetch('http://127.0.0.1/api/v1/chats_openai/f26e8898562611f09d0f92778ce812af/chat/completions', {
        method: 'post',
        body: JSON.stringify({
            "model": "model",
            "messages": [{ role: "user", content: data }],
            'stream': true,
        }),

        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ragflow-BiMDE4MTA0NTJmMjExZjA5NDg0YmUzYT' },
    })
    return response;
}
