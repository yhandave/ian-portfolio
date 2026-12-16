# Ian Dave — React + Python Portfolio

## Frontend (React + Vite)
1. Install Node.js LTS.
2. Open this folder in VS Code.
3. Run `npm install`
4. Run `npm run dev`
5. Open the local URL Vite displays.

## Deploy frontend to Vercel
1. Push this folder to GitHub.
2. Import the repository in Vercel.
3. Framework preset: Vite
4. Build command: `npm run build`
5. Output directory: `dist`
6. Deploy.

## Optional Python API
The contact form opens an email app by default. To receive submissions through Python:
1. Deploy the `backend` folder separately to a Python host such as Render.
2. Install backend requirements and start with `gunicorn app:app`.
3. Add a Vercel environment variable named `VITE_API_URL` with the deployed API URL.
4. Redeploy the frontend.

The sample Python API validates and receives form data but does not email or permanently store it. Add an email provider or database before using it as a production contact system.

## Personalize
Replace `your-email@example.com` and `yourusername` in `src/App.jsx`.
Add your profile photo and project screenshots. Update project links and list only skills you have used.
