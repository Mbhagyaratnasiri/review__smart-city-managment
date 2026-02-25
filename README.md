# Smart City Management — Frontend

Commands to get the app running locally:

1. Install dependencies:

```bash
npm install
```

2. Start dev server:

```bash
npm run dev
```

Notes:
- This project uses Vite. The React entry is `src/main.jsx` which mounts into `#root` in the `index.html` file.
- I fixed a duplicate import in `src/AdminDashboard.jsx` that would previously break bundling.
