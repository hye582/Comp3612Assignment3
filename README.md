# COMP 3612 Assignment 3 – Art API

This project uses Node.js and Express to serve data about paintings, artists, and galleries. Each link below opens a live API response in JSON. Tests marked “Not found” are expected to return a `404` status and a JSON error message.

## Paintings

| Test link | Expected result |
|---|---|
| [All paintings](https://comp3612assignment3-6znc.onrender.com/api/paintings) | 331 paintings |
| [Painting ID 433](https://comp3612assignment3-6znc.onrender.com/api/painting/433) | One painting with ID 433 |
| [Unknown painting ID](https://comp3612assignment3-6znc.onrender.com/api/painting/43374534856) | Not found |
| [Paintings in gallery 7](https://comp3612assignment3-6znc.onrender.com/api/painting/gallery/7) | 25 paintings |
| [Unknown gallery ID](https://comp3612assignment3-6znc.onrender.com/api/painting/gallery/43374534856) | Not found |
| [Paintings by artist 106](https://comp3612assignment3-6znc.onrender.com/api/painting/artist/106) | 6 paintings |
| [Unknown artist ID](https://comp3612assignment3-6znc.onrender.com/api/painting/artist/43374534856) | Not found |
| [Paintings from 1850 to 1900](https://comp3612assignment3-6znc.onrender.com/api/painting/year/1850/1900) | 100 paintings, including both boundary years |
| [Paintings from 2200 to 2400](https://comp3612assignment3-6znc.onrender.com/api/painting/year/2200/2400) | Not found |
| [Titles containing “self”](https://comp3612assignment3-6znc.onrender.com/api/painting/title/self) | 16 paintings |
| [No matching title](https://comp3612assignment3-6znc.onrender.com/api/painting/title/dfjkghdfkgh) | Not found |
| [Paintings with the color Napa](https://comp3612assignment3-6znc.onrender.com/api/painting/color/NAPA) | 16 paintings |
| [Paintings with the color Coffee Bean](https://comp3612assignment3-6znc.onrender.com/api/painting/color/coffee%20bean) | 6 paintings |
| [No matching color](https://comp3612assignment3-6znc.onrender.com/api/painting/color/kcvhvxchbkcj) | Not found |

## Artists

| Test link | Expected result |
|---|---|
| [All artists](https://comp3612assignment3-6znc.onrender.com/api/artists) | 78 artists |
| [Artists from the Netherlands](https://comp3612assignment3-6znc.onrender.com/api/artists/Netherlands) | 16 artists |
| [No artists from the given country](https://comp3612assignment3-6znc.onrender.com/api/artists/sdfjjsdf) | Not found |

## Galleries

| Test link | Expected result |
|---|---|
| [All galleries](https://comp3612assignment3-6znc.onrender.com/api/galleries) | 35 galleries |
| [Galleries in France](https://comp3612assignment3-6znc.onrender.com/api/galleries/france) | 3 galleries |
| [No galleries in the given country](https://comp3612assignment3-6znc.onrender.com/api/galleries/kcvhvxchbkcj) | Not found |

## Run locally

1. Open a terminal in the project folder.
2. Run `npm install` to install the dependencies.
3. Run `node server.js` to start the server.
4. Open http://localhost:8080/api/artists in a browser.