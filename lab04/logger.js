// 953261 Lab 4 — prints one line per request, like in Lab 3.  You do NOT need to edit this file.
//   GET /api/menu → 200 (2 ms)
export function logger(req, res, next) {
  const start = Date.now();
  const url = req.originalUrl;
  res.on("finish", () => {
    if (!process.env.NODE_TEST_CONTEXT) console.log(`${req.method} ${url} → ${res.statusCode} (${Date.now() - start} ms)`);
  });
  next(); // pass the request on to the next app.use / route
}
