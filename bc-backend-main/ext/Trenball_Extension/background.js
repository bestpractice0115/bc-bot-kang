let socket;

function connect() {

    socket = new WebSocket("ws://localhost:3000");

    socket.onopen = () => {
        console.log("✅ WebSocket connected");
        socket.send(JSON.stringify({
            command: 'id',
            id: 1
        }))
    };

    socket.onmessage = (event) => {

        console.log("Server:", event.data);

        chrome.tabs.query({url: "https://bc.fun/*"}, tabs => {
            tabs.forEach(tab => {
                console.log(tab);
                chrome.tabs.sendMessage(tab.id, {
                    action: "serverMessage",
                    data: event.data
                });

            });

        });

    };

    socket.onclose = () => {

        console.log("Disconnected");

        setTimeout(connect, 300);

    };

}

connect();


chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {

    if (message.action === "sendToServer") {

        if (!socket || socket.readyState !== WebSocket.OPEN) {
            console.error("WebSocket is not connected");

            sendResponse({
                success: false,
                error: "WebSocket not connected"
            });

            return true;
        }

        try {
            socket.send(JSON.stringify(message.data));

            sendResponse({
                success: true
            });

        } catch (err) {

            console.error(err);

            sendResponse({
                success: false,
                error: err.message
            });
        }
    }

    return true;
});