# Session desk

A local screen for a BC.GAME crash session. Charts, counts, and actions stay on BC.GAME. Other crash games are listed in the game strip, each with an icon. Selecting one of those names does not open the site and does not switch the connection.

## Start

```bash
cd bc-backend-main
npm run dev

cd bc-frontend-main
npm run start
```

The first start can take several minutes. If the window says Node.js is missing, install the LTS version from https://nodejs.org/ and double-click the file again.

A line in the helper window that says MongoDB is not available is expected. The desk still opens.

## Games on the strip

| Game | What it does |
| --- | --- |
| BC.GAME | Connected. This is the default, marked Live. |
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

Slide the strip sideways if the window is too narrow to show every icon and name.

## Guides

- `BC-User-Guide.docx` explains the screen for everyday use.
- `BC-Project-Guide.docx` explains setup, folders, and maintenance.
- `bc-backend-main/Readme.md` has the same game list plus the developer start commands.
