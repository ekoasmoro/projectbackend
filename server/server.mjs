import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import fs from "fs/promises";

const app = express();
const PORT = 3000;

// middleware
app.use(cors());
app.use(bodyParser.json());

// endpoint
app.post("/login", async (req, res) => {
  const { email, password } = req.body;
     console.log("Request body:", req.body); // <-- debug

  const dataUser = await fs.readFile("../user/users.json", "utf-8");
  const users = JSON.parse(dataUser);

  const user = users.find((u) => u.email === email && u.password === password);

  if (user) {
    res.json({
      success: true,
      message: "Login berhasil!",
    });
  } else {
    res.json({
      success: false,
      message: "Email atau passowrd salah",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
