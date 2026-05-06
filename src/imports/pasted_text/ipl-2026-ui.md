Design a modern sports website UI for IPL 2026 with a dark theme and card-based layout.

Include structured match data and simulate frontend interactions with dynamic points table updates.

MATCH DATA:

[
{ "match": 1, "teams": "SRH vs RCB", "winner": "User Select" },
{ "match": 2, "teams": "KKR vs MI", "winner": "User Select" },
{ "match": 3, "teams": "CSK vs RR", "winner": "User Select" },
{ "match": 4, "teams": "GT vs PBKS", "winner": "User Select" },
{ "match": 5, "teams": "LSG vs DC", "winner": "User Select" },
{ "match": 6, "teams": "SRH vs KKR", "winner": "User Select" },
{ "match": 7, "teams": "CSK vs PBKS", "winner": "User Select" },
{ "match": 8, "teams": "MI vs DC", "winner": "User Select" },
{ "match": 9, "teams": "RR vs GT", "winner": "User Select" },
{ "match": 10, "teams": "SRH vs LSG", "winner": "User Select" },
{ "match": 11, "teams": "RCB vs CSK", "winner": "User Select" },
{ "match": 12, "teams": "KKR vs PBKS", "winner": "User Select" },
{ "match": 13, "teams": "RR vs MI", "winner": "User Select" },
{ "match": 14, "teams": "GT vs DC", "winner": "User Select" },
{ "match": 15, "teams": "KKR vs LSG", "winner": "User Select" },
{ "match": 16, "teams": "RCB vs RR", "winner": "User Select" },
{ "match": 17, "teams": "SRH vs PBKS", "winner": "User Select" },
{ "match": 18, "teams": "CSK vs DC", "winner": "User Select" },
{ "match": 19, "teams": "LSG vs GT", "winner": "User Select" },
{ "match": 20, "teams": "RCB vs MI", "winner": "User Select" },

{ "match": 21, "teams": "SRH vs RR", "winner": "User Select" },
{ "match": 22, "teams": "CSK vs KKR", "winner": "User Select" },
{ "match": 23, "teams": "RCB vs LSG", "winner": "User Select" },
{ "match": 24, "teams": "MI vs PBKS", "winner": "User Select" },
{ "match": 25, "teams": "GT vs KKR", "winner": "User Select" },
{ "match": 26, "teams": "RCB vs DC", "winner": "User Select" },
{ "match": 27, "teams": "SRH vs CSK", "winner": "User Select" },
{ "match": 28, "teams": "KKR vs RR", "winner": "User Select" },
{ "match": 29, "teams": "PBKS vs LSG", "winner": "User Select" },
{ "match": 30, "teams": "GT vs MI", "winner": "User Select" },
{ "match": 31, "teams": "SRH vs DC", "winner": "User Select" },
{ "match": 32, "teams": "LSG vs RR", "winner": "User Select" },
{ "match": 33, "teams": "MI vs CSK", "winner": "User Select" },
{ "match": 34, "teams": "RCB vs GT", "winner": "User Select" },
{ "match": 35, "teams": "DC vs PBKS", "winner": "User Select" },
{ "match": 36, "teams": "RR vs SRH", "winner": "User Select" },
{ "match": 37, "teams": "GT vs CSK", "winner": "User Select" },
{ "match": 38, "teams": "LSG vs KKR", "winner": "User Select" },
{ "match": 39, "teams": "DC vs RCB", "winner": "User Select" },
{ "match": 40, "teams": "PBKS vs RR", "winner": "User Select" },

{ "match": 41, "teams": "MI vs SRH", "winner": "User Select" },
{ "match": 42, "teams": "GT vs RCB", "winner": "User Select" },
{ "match": 43, "teams": "RR vs DC", "winner": "User Select" },
{ "match": 44, "teams": "CSK vs MI", "winner": "User Select" },
{ "match": 45, "teams": "SRH vs KKR", "winner": "User Select" },
{ "match": 46, "teams": "GT vs PBKS", "winner": "User Select" },
{ "match": 47, "teams": "MI vs LSG", "winner": "User Select" },
{ "match": 48, "teams": "DC vs CSK", "winner": "User Select" },
{ "match": 49, "teams": "SRH vs PBKS", "winner": "User Select" },
{ "match": 50, "teams": "LSG vs RCB", "winner": "User Select" },
{ "match": 51, "teams": "DC vs KKR", "winner": "User Select" },
{ "match": 52, "teams": "RR vs GT", "winner": "User Select" },
{ "match": 53, "teams": "CSK vs LSG", "winner": "User Select" },
{ "match": 54, "teams": "RCB vs MI", "winner": "User Select" },
{ "match": 55, "teams": "PBKS vs DC", "winner": "User Select" },
{ "match": 56, "teams": "GT vs SRH", "winner": "User Select" },
{ "match": 57, "teams": "RCB vs KKR", "winner": "User Select" },
{ "match": 58, "teams": "PBKS vs MI", "winner": "User Select" },
{ "match": 59, "teams": "LSG vs CSK", "winner": "User Select" },
{ "match": 60, "teams": "KKR vs GT", "winner": "User Select" },

{ "match": 61, "teams": "PBKS vs RCB", "winner": "User Select" },
{ "match": 62, "teams": "DC vs RR", "winner": "User Select" },
{ "match": 63, "teams": "CSK vs SRH", "winner": "User Select" },
{ "match": 64, "teams": "RR vs LSG", "winner": "User Select" },
{ "match": 65, "teams": "KKR vs MI", "winner": "User Select" },
{ "match": 66, "teams": "CSK vs GT", "winner": "User Select" },
{ "match": 67, "teams": "SRH vs RCB", "winner": "User Select" },
{ "match": 68, "teams": "LSG vs PBKS", "winner": "User Select" },
{ "match": 69, "teams": "MI vs RR", "winner": "User Select" },
{ "match": 70, "teams": "KKR vs DC", "winner": "User Select" }
]

INTERACTION LOGIC (IMPORTANT):

- When user selects a winner:
  → Winning team gets 2 points
  → Losing team gets 0 points

- Add option: "Match Abandoned / No Result"
  → Both teams get 1 point each

- Points Table should update dynamically:
  Columns:
  - Team Name
  - Matches Played
  - Wins
  - Losses
  - No Result
  - Points

- Points calculation rules:
  Points = (Wins × 2) + (No Result × 1)

- Table should auto-sort by highest points

UI REQUIREMENTS:

- Match cards with "Select Winner" dropdown:
  Options:
  - Team A
  - Team B
  - No Result

- Highlight selected winner in green
- Show updated points table in real-time
- Highlight Top 4 teams

- Smooth animations and hover effects
- Fully responsive design

NAVIGATION:
Home | Matches | Points Table | Teams

GOAL:
A frontend IPL prediction dashboard where user selections automatically update standings and simulate tournament progression.