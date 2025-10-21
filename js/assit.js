const chatWindow = document.getElementById('chat-window');
const chatForm = document.getElementById('chat-form');
const userInput = document.getElementById('user-input');

// Function to add messages to the chat window
function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', sender);
    const messageText = document.createElement('span');
    messageText.classList.add('msg-text');
    messageText.textContent = text;
    messageDiv.appendChild(messageText);
    chatWindow.appendChild(messageDiv);
    chatWindow.scrollTop = chatWindow.scrollHeight; // Scroll to bottom
}

// Conversation history to send to the backend
let conversationHistory = [];

// Call backend /api/ask to get AI response
async function getAIResponse(userMessage) {
    try {
        const res = await fetch('/api/ask', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: userMessage, history: conversationHistory })
        });

        if (!res.ok) {
            const err = await res.json().catch(() => ({}));
            throw new Error(err.error || `Server returned ${res.status}`);
        }

        const data = await res.json();
        // update local history if backend returned it
        if (data.history) conversationHistory = data.history;
        return data.reply || 'No reply';
    } catch (err) {
        console.error('Error fetching AI reply:', err);
        return 'I am still learning ! comming soon !.';
    }
}

chatForm.addEventListener('submit', async function (e) {
    e.preventDefault();
    const message = userInput.value.trim();
    if (message === "") return;

    addMessage(message, 'user');
    userInput.value = '';

    // Show a temporary typing indicator
    addMessage('...', 'ai');
    const lastAiBubble = chatWindow.querySelectorAll('.message.ai');
    const typingBubble = lastAiBubble[lastAiBubble.length - 1];

    const aiReply = await getAIResponse(message);

    // Replace typing indicator with real reply
    if (typingBubble) {
        typingBubble.querySelector('.msg-text').textContent = aiReply;
    } else {
        addMessage(aiReply, 'ai');
    }
});