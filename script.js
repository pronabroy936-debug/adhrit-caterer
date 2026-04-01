function toggleChat() {
    const chat = document.getElementById("chatbox");
    chat.style.display = chat.style.display === "block" ? "none" : "block";
}

const input = document.getElementById("chatInput");
const body = document.getElementById("chatBody");

input.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        let msg = input.value;

        body.innerHTML += "<p><b>You:</b> " + msg + "</p>";

        let reply = "We will contact you soon.";

        if (msg.toLowerCase().includes("price")) {
            reply = "Prices depend on event size. Please WhatsApp us.";
        }

        body.innerHTML += "<p><b>Bot:</b> " + reply + "</p>";

        input.value = "";
        body.scrollTop = body.scrollHeight;
    }
});