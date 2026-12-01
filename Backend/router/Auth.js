const router = require('express').Router()
const {db} = require('../model/dbConnection')
const bcrypt = require("bcrypt")

const query = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.query(sql, params, (err, result) => (err ? reject(err) : resolve(result)));
  });
 
// Middleware: hanya boleh lanjut kalau sudah login (punya session)
function requireLogin(req, res, next) {
  if (!req.session.user) {
    return res.status(401).json({ error: true, message: "Silakan login dulu" });
  }
  next();
}
 
// ============================
// REGISTER
// ============================
router.post("/register", async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res
        .status(400)
        .json({ error: true, message: "Username dan password tidak boleh kosong" });
    }
 
    const cek = await query("SELECT COUNT(id) AS total FROM data WHERE username = ?", [username]);
    if (cek[0].total > 0) {
      return res.json({ error: true, message: "User sudah ada" });
    }
 
    const hashed = bcrypt.hashSync(password, 10);
    await query("INSERT INTO data(username, password) VALUES(?, ?)", [username, hashed]);
 
    res.json({ success: true, message: "Registrasi berhasil" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: true, message: "Kesalahan server" });
  }
});
 
// ============================
// LOGIN  -> membuat session
// ============================
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;
 
    const data = await query("SELECT * FROM data WHERE username = ?", [username]);
    if (data.length === 0) {
      return res.json({ error: true, message: "Username tidak ditemukan" });
    }
 
    const cocok = await bcrypt.compare(String(password), data[0].password);
    if (!cocok) {
      return res.json({ error: true, message: "Password tidak cocok" });
    }
 
    // Simpan data user ke session (sesi kadaluarsa sesuai cookie.maxAge di app.js)
    req.session.user = { id: data[0].id, username: data[0].username };
 
    res.json({ success: true, message: "Login berhasil" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: true, message: "Kesalahan server" });
  }
});
 
// ============================
// PROFILE  -> contoh route yang butuh login
// ============================
router.get("/profile", requireLogin, (req, res) => {
  res.json({ success: true, user: req.session.user });
});
 
// ============================
// LOGOUT  -> hapus session
// ============================
router.post("/logout", (req, res) => {
  req.session.destroy(() => {
    res.clearCookie("connect.sid");
    res.json({ success: true, message: "Logout berhasil" });
  });
});



module.exports = router