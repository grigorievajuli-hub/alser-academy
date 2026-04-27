document.addEventListener('DOMContentLoaded', () => {
    const chatbotWidget = document.getElementById('chatbot-widget');
    const chatbotToggle = document.getElementById('chatbot-toggle');
    const chatbotPanel = document.getElementById('chatbot-panel');
    const chatbotClose = document.getElementById('chatbot-close');
    const chatInput = document.getElementById('chat-input');
    const chatSendBtn = document.getElementById('chat-send');
    const chatMessages = document.getElementById('chat-messages');

    // System prompt with context from the technical specification
    const systemPrompt = `Ти - AI-асистент Alser Academy (Product & Service). 
Твоє завдання - допомагати співробітникам компанії з інформацією про продукти та послуги.
База знань:
1. Жалюзі та ролети: Вертикальні (89/127мм, String), Горизонтальні алюмінієві (Standart 25, Mini 16, Magnus 16/25, Venus 16/25), Дерев'яні та бамбукові (Classic 25/50мм). Тканинні ролети та День-Ніч (Відкриті, Закриті, 3D Shade). Термін виготовлення 2-3 дні.
2. Штори та текстиль: Римські (Basic, Simple, подвійні), Плісе (Прямокутні, Складні, Комбіновані форми), Класичні, Японські, Мультиштори. Тканини: Blackout (100% захист), Dimout, Тюль. Термін: 3-7 днів.
3. Прання та хімчистка: Демонтаж -> Прання/Хімчистка -> Навішування. Термін 3-7 днів. Вартість від 104 грн/м2. Тканини Blackout не можна прати у звичайній машині!

Відповідай коротко, професійно, українською мовою. Якщо запит стосується візуального підбору, додай посилання на фото з сайту Alser або Instagram (наприклад, "[Дивитися фото на alser.ua]").`;

    // Make widget visible after a short delay
    setTimeout(() => {
        chatbotWidget.classList.remove('hidden');
    }, 1000);

    chatbotToggle.addEventListener('click', () => {
        chatbotPanel.classList.toggle('hidden');
        if (!chatbotPanel.classList.contains('hidden')) {
            chatInput.focus();
        }
    });

    chatbotClose.addEventListener('click', () => {
        chatbotPanel.classList.add('hidden');
    });

    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    chatSendBtn.addEventListener('click', sendMessage);

    async function sendMessage() {
        const text = chatInput.value.trim();
        if (!text) return;

        // Add user message
        addMessage(text, 'user');
        chatInput.value = '';

        // Show typing indicator
        const typingId = 'typing-' + Date.now();
        chatMessages.innerHTML += \`
            <div id="\${typingId}" class="message ai">
                <div class="bubble typing-indicator">
                    <span></span><span></span><span></span>
                </div>
            </div>
        \`;
        scrollToBottom();

        const apiKey = localStorage.getItem('openai_key');

        if (apiKey) {
            // Call real OpenAI API
            try {
                const response = await fetch('https://api.openai.com/v1/chat/completions', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': \`Bearer \${apiKey}\`
                    },
                    body: JSON.stringify({
                        model: "gpt-3.5-turbo",
                        messages: [
                            { role: "system", content: systemPrompt },
                            { role: "user", content: text }
                        ],
                        max_tokens: 150
                    })
                });
                
                const data = await response.json();
                document.getElementById(typingId).remove();
                
                if (data.choices && data.choices[0]) {
                    addMessage(data.choices[0].message.content, 'ai');
                } else if (data.error) {
                    addMessage("Помилка API: " + data.error.message, 'ai');
                }
            } catch (error) {
                document.getElementById(typingId).remove();
                addMessage("Помилка з'єднання з API.", 'ai');
            }
        } else {
            // Mock Fallback Logic based on User Task Requirements
            setTimeout(() => {
                document.getElementById(typingId).remove();
                
                let reply = "Я можу відповісти на питання про штори, жалюзі або послугу прання.";
                const lowerText = text.toLowerCase();
                
                if (lowerText.includes("ванн")) {
                    reply = "Для ванної кімнати найкраще підійдуть алюмінієві жалюзі або вологостійкі ролети.";
                } else if (lowerText.includes("ширина") || lowerText.includes("максимальн")) {
                    reply = "Максимальна ширина для рулонних штор залежить від типу валу та тканини (зазвичай до 2-2.5м). Зверніться до технічного каталогу.";
                } else if (lowerText.includes("пранн") || lowerText.includes("замовити")) {
                    reply = "Алгоритм: Майстер приїде, зніме штори, ми їх професійно почистимо в нашому цеху і повісимо назад. Термін 3-7 днів.";
                } else if (lowerText.includes("покажи") || lowerText.includes("інтер'єр")) {
                    reply = "Ось як виглядають наші римські штори в інтер'єрі: <br><br> <a href='https://alser.ua' target='_blank'>[Дивитися фото на alser.ua]</a>";
                }
                
                addMessage(reply + "<br><br><small><i>(Демо-режим. Додайте API ключ для повноцінної роботи)</i></small>", 'ai');
            }, 1000);
        }
    }

    function addMessage(text, sender) {
        const msgDiv = document.createElement('div');
        msgDiv.className = \`message \${sender}\`;
        msgDiv.innerHTML = \`<div class="bubble">\${text}</div>\`;
        chatMessages.appendChild(msgDiv);
        scrollToBottom();
    }

    function scrollToBottom() {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
});
