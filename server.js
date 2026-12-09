const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const port = process.env.PORT || 8080;

// Load the artist data once when the server starts.
const filePath = path.join(__dirname, "data", "artists.json");
const artists = JSON.parse(fs.readFileSync(filePath, "utf8"));

app.get("/api/artists", (req, resp) => {
    resp.json(artists);
});

app.listen(port, () => {
    console.log("Server running on port " + port);
});