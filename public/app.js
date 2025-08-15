const API_URL = "http://localhost:3000/api/messages";
const form = document.getElementById("messageForm");
const authorInput = document.getElementById("authorInput");
const messageInput = document.getElementById("messageInput");
const messagesList = document.getElementById("messagesList");

async function loadMessages() {
    messagesList.innerHTML = "";
    const res = await fetch(API_URL);
    const messages = await res.json();
    messages.forEach(msg => {
        const li = document.createElement("li");
        li.innerHTML = `
            <span><strong>${msg.author || "Anonyme"}</strong> : ${msg.text}</span>
            <div>
                <button onclick="editMessage(${msg.id}, '${msg.text}')">✏ Modifier</button>
                <button onclick="deleteMessage(${msg.id})">🗑 Supprimer</button>
            </div>
        `;
        messagesList.appendChild(li);
    });
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const newMessage = { 
        author: authorInput.value,
        text: messageInput.value 
    };
    await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newMessage)
    });
    messageInput.value = "";
    loadMessages();
});

async function deleteMessage(id) {
    if (confirm("Supprimer ce message ?")) {
        await fetch(`${API_URL}/${id}`, { method: "DELETE" });
        loadMessages();
    }
}

async function editMessage(id, oldText) {
    const newText = prompt("Modifier le message :", oldText);
    if (newText && newText.trim() !== "") {
        await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text: newText })
        });
        loadMessages();
    }
}

loadMessages();
