# Chrome Extension: Local WebSocket Hash Monitor

This extension:
- injects on https://bc.fun/game/crash?type=trenball
- connects to a WebSocket server at ws://localhost:3000
- runs a function named checkHash every 10ms
- sends generated hash data to the server when the socket is open

## Load in Chrome
1. Open chrome://extensions
2. Enable Developer mode
3. Click Load unpacked
4. Select this folder

## Local WebSocket server
Make sure a WebSocket server is running on localhost:3000 before loading the extension.
