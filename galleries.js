const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "data", "galleries.json");
const galleries = JSON.parse(fs.readFileSync(filePath, "utf8"));

// Register both gallery routes on the same Express app as the artist routes.
function addGalleryRoutes(app) {
    app.get("/api/galleries", (req, resp) => {
        resp.json(galleries);
    });

    app.get("/api/galleries/:country", (req, resp) => {
        const country = req.params.country.toLowerCase();

        const matches = galleries.filter(gallery =>
            gallery.GalleryCountry.toLowerCase() === country
        );

        if (matches.length === 0) {
            return resp.status(404).json({ error: "No galleries found for that country." });
        }

        resp.json(matches);
    });
}

module.exports = addGalleryRoutes;