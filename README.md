# MERN Mental Journal (SDG3)
A privacy-first mental health journaling app built with the MERN stack. Includes optional anonymized sharing for SDG 3 analytics.
## How to run (local)
1. Start MongoDB (e.g. `mongod` or use Docker). 
2. Backend:
   - `cd server`
   - `npm install`
   - copy `.env.example` to `.env` and set `MONGODB_URI` and `JWT_SECRET`
   - `npm run dev`
3. Frontend:
   - `cd client`
   - `npm install`
   - `npm run dev`
## Docker (simple)
Use the included `docker-compose.yml` to run a quick full-stack instance locally.
