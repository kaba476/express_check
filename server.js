const express = require("express");
const app = express();

// Middleware heures de travail
const workingHours = (req, res, next) => {
  const now = new Date();
  const day = now.getDay();   // 
  const hour = now.getHours(); // 

  // Heures de travail 
  if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
    next(); // site accessible
  } else {
    res.send("<h2>L'application est fermée. Heures de travail: Lundi-Vendredi (9h-17h)</h2>");
  }
};

app.use(workingHours);



app.use(workingHours);
app.use(express.static("public"));
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/views/index.html");
});

app.get("/services", (req, res) => {
    res.sendFile(__dirname + "/views/services.html");
});

app.get("/contact", (req, res) => {
    res.sendFile(__dirname + "/views/contact.html");
});
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
