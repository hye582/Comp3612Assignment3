const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "data", "paintings-nested.json");
const paintings = JSON.parse(fs.readFileSync(filePath, "utf8"));

// Filtered searches return a list, or a JSON error if the list is empty.
function sendPaintingMatches(resp, matches) {
    if (matches.length === 0) {
        return resp.status(404).json({ error: "No paintings found." });
    }

    resp.json(matches);
}

function addPaintingRoutes(app) {
    app.get("/api/paintings", (req, resp) => {
        resp.json(paintings);
    });

    // A painting ID identifies one painting, so return an object.
    app.get("/api/painting/:id", (req, resp) => {
        const id = Number(req.params.id);
        const painting = paintings.find(p => p.paintingID === id);

        if (!painting) {
            return resp.status(404).json({ error: "Painting ID not found." });
        }

        resp.json(painting);
    });

    app.get("/api/painting/gallery/:id", (req, resp) => {
        const id = Number(req.params.id);
        const matches = paintings.filter(p => p.gallery.galleryID === id);
        sendPaintingMatches(resp, matches);
    });

    app.get("/api/painting/artist/:id", (req, resp) => {
        const id = Number(req.params.id);
        const matches = paintings.filter(p => p.artist.artistID === id);
        sendPaintingMatches(resp, matches);
    });

        // Include paintings from both the first and the last year.
    app.get("/api/painting/year/:min/:max", (req, resp) => {
        const min = Number(req.params.min);
        const max = Number(req.params.max);

        const matches = paintings.filter(p =>
            p.yearOfWork >= min && p.yearOfWork <= max
        );

        sendPaintingMatches(resp, matches);
    });

    // The search text can appear anywhere in the title.
    app.get("/api/painting/title/:text", (req, resp) => {
        const text = req.params.text.toLowerCase();

        const matches = paintings.filter(p =>
            p.title.toLowerCase().includes(text)
        );

        sendPaintingMatches(resp, matches);
    });

    app.get("/api/painting/color/:name", (req, resp) => {
        const name = req.params.name.toLowerCase();

        const matches = paintings.filter(p => {
            const colors = p.details.annotation.dominantColors;

            // One matching color is enough to include this painting.
            return colors.some(color => color.name.toLowerCase() === name);
        });

        sendPaintingMatches(resp, matches);
    });
}

module.exports = addPaintingRoutes;