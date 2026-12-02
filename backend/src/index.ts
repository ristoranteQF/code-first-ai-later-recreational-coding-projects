import app from "./app.js";

app.listen(Number(process.env.PORT ?? 3000), () => console.log("Server running on http://localhost:3000"));