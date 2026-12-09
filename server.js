const express = require("express");
const fs = require("fs");
const path = require("path");
const addGalleryRoutes = require("./galleries");
const addPaintingRoutes = require("./paintings");

const app = express();
const port = process.env.PORT || 8080;

// Load the artist data once when the server starts.
const filePath = path.join(__dirname, "data", "artists.json");
const artists = JSON.parse(fs.readFileSync(filePath, "utf8"));

app.get("/api/artists", (req, resp) => {
    resp.json(artists);
});

app.get("/api/artists/:country", (req, resp) => {
    const country = req.params.country.toLowerCase();

    // Compare both values in lowercase so capitalization doesn't affect the search.
    const matches = artists.filter(artist =>
        artist.Nationality.toLowerCase() === country
    );

    if (matches.length === 0) {
        return resp.status(404).json({ error: "No artists found for that country." });
    }

    resp.json(matches);
});

addGalleryRoutes(app);
addPaintingRoutes(app);

app.listen(port, () => {
    console.log("Server running on port " + port);
});

