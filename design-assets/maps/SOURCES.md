# Map data

`land-110m.json` is from the world-atlas package (v2.0.2, via cdn.jsdelivr.net), built from Natural Earth 1:110m land. Natural Earth is public domain. Downloaded 2026-12-01 with the owner's OK.

`python -I scripts/build-land-dots.py design-assets/maps/land-110m.json src/data/land-dots.json` turns it into the land points the globe on /games draws. The site never loads map data from outside.
