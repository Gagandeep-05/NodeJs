import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(express.urlencoded({ extended: true })); 


app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});


app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (password === "admin") {
    
    return res.redirect("/admin/dashboard");
  } else {
    return res.send("<h1>Access Denied</h1>");
  }
});

app.get("/admin/dashboard", (req, res) => {
  res.send("<h1>Welcome to Admin Dashboard ✅</h1>");
});

app.listen(3000, () => {
  console.log("Server running on port 3000 ✅");
});