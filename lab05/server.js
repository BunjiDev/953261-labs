// 953261 Lab 5 — starts the server.  You do NOT need to edit this file.
// The routes are in app.js. They are separate so that npm test can use app.js without starting this server.
//
//   npm start      starts the server and restarts it every time you save a file   (stop: Ctrl + C)
import { app } from "./app.js";

const port = Number(process.env.PORT ?? 3000);

app.listen(port, (err) => {
  // Express 5 gives you the error here, for example when the port is already in use.
  if (err) {
    console.error(err.code === "EADDRINUSE" ? `Port ${port} is already in use. Stop the other server with Ctrl + C.` : err.message);
    process.exit(1);
  }
  console.log(`Kad Café server: http://localhost:${port}`);
});
