# Session desk

The running project is a local session desk. From the folder that contains `bc-backend-main` and `bc-frontend-main`, double-click `Start Session Desk.bat`, then leave the two windows it opens running. The desk address is http://localhost:8080/#/ .

BC.GAME is the connected game. The desk also lists other crash games, each with its own icon. Those names are shown only. Selecting one does not open that site and does not change the connection.

| Game | On the desk |
| --- | --- |
| BC.GAME | Connected. Selected when the page opens. Marked Live. |
| Stake | Listed only |
| Roobet | Listed only |
| Shuffle | Listed only |
| Rollbit | Listed only |
| Gamdom | Listed only |
| Duelbits | Listed only |
| Rainbet | Listed only |
| BetFury | Listed only |
| 1xBet | Listed only |
| Mostbet | Listed only |
| BitStarz | Listed only |
| TrustDice | Listed only |

Guides in the project folder:

- `BC-User-Guide.docx` for people using the screen
- `BC-Project-Guide.docx` for setup and maintenance

The notes under "The project Vision" are an older description. They do not describe the desk that runs now.

# The project Vision

It provide snipers with correct toknomics and potential buyers count, so it will be good to dump or not

This service will provide the following information

1) User signin and signup
2) Generate or register user's wallet's private key
3) Snipper Setting - it must be distinguise with Banana gun
- Set token address
	The service will be show the simulation result
	- Buy and Sell fee
	- Initial invest amount
	- Massive simulation result
- Buy setting
	1) Buy Token with token amount
		- Max invest amount
		- Transaction fail condition: Buy limit X
		- Token amount
	2) Buy Token with eth amount

	- fee setting
	- auto approve
- Rug setting
	- fee limit
	- removeLiquidity
	- addBot
4) Need to be provide real time graph and estimated profit

The sketch UI

Welcome to Snippers
Administrators
- Users
- 

Users
- Wallets
- Sinppers
- New Pairs
- Sinppers
- Favorites
- Prelaunch Calls

# Requirements
OS: windows 10+
Node: 18 or newer

# How to run

Backend (API and websocket, port 3000):

~~~sh
cd bc-backend-main
npm start
~~~

Frontend dashboard (port 8080):

~~~sh
cd bc-frontend-main
npm start
~~~

Open http://localhost:8080 . The page talks to the backend at the address in `bc-frontend-main/src/env.json`.
MongoDB is optional. Without it, the dashboard still loads and login/register return "Database is not connected".
	
