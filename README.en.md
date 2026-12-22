# Mount Jiuhua 3D Map

[Open the map](https://jhsjuzhilin.cn/) · [中文说明](README.md) · [Code and data licenses](THIRD_PARTY_NOTICES.md) · [Image credits](research/place-photos/RIGHTS.md)

Two temples can look close on a flat map and still be a long climb apart. This interactive model of Mount Jiuhua (九华山), Anhui, China, lets you tilt the terrain, follow a route and see where a cable car or a flight of steps fits into the day. Both suggested trips start at the Sanjiaozhou shuttle stop (三角洲车站) in Jiuhua Street.

## Try a route

The interface and place names are in Chinese. You can copy the names below into the search box.

1. Choose **全山** (whole mountain) for an overview. Drag with one finger to rotate, move two fingers together to pan and pinch to zoom. On a computer, drag with the left button to rotate, the right button to pan and use the wheel to zoom.
2. Open **找地点** (find a place) and search for `百岁宫` (Baisui Palace). Select the result to move the camera there. Tap a map label to open its place card. Try `公厕` for public toilets or `索道` for ropeways.
3. Open **推荐路线** (suggested routes). The half-day trip, **九华街礼佛半日线**, visits the temples around Jiuhua Street and takes the funicular up to Baisui Palace and back. The full-day trip, **天台一日线**, takes the ropeway up to Tiantai and returns on foot via Huiju Temple (慧居寺).

The [map data](site/data/geodata.json) covers about 5.47 × 5.54 km. This snapshot has 327 searchable places, including 109 temples, and 1,424 building footprints. A footprint is not a surveyed 3D building. The model exaggerates relief, estimates building details and reconstructs some locations from photos and published records. Use it to plan a visit, not for turn-by-turn directions. Check local signs and current transport notices on the day.

Location is optional. The app requests browser permission only when you tap the location control. It does not store or upload your position. Opening Amap for directions takes you to a separate service.

## Run locally

From the repository root, serve the checked-in `site/` directory with Python 3:

```sh
python3 -m http.server 8769 --bind 127.0.0.1 --directory site
```

Open [http://127.0.0.1:8769/](http://127.0.0.1:8769/) in a WebGL-capable browser. If 3D rendering is unavailable, the text guide still lets you search places and read both routes. No build or API key is needed to view the map. Opening `site/index.html` directly from disk is not equivalent: the web build fetches terrain and place data over HTTP. Press `Ctrl+C` to stop the server.

## Change the map

- Start with [site/app.js](site/app.js) and its imports. Search, routes and camera controls live in [place-search.js](site/place-search.js), [routes.js](site/routes.js) and [map-navigation.js](site/map-navigation.js).
- The browser runs the generated `site/app.bundle.js`. After changing JavaScript or map data, run `sh scripts/build_web.sh` before refreshing. The script uses Python 3, Node.js and npm to bundle the app and refresh cache keys. npm may download the pinned version of esbuild on the first run.
- For a place correction, consult the [place sources](research/place-details/README.md) and [data provenance](site/data/provenance.json). The [Chinese project notes](使用说明.md) document the reconstruction process and its limitations.

Run these checks from the repository root (CI uses Node.js 24):

```sh
sh scripts/build_web.sh --check
node --test scripts/test_geolocation.mjs scripts/test_place_search.mjs scripts/test_amap.mjs
python3 scripts/r3/place_photos.py --check
```

The last command checks photo files and catalog consistency, not permission to publish them.

## Report a correction

[Open an issue](https://github.com/zhuzhuoran/jiuhuashan-3d-map-v2/issues) with the Chinese place name, what the map shows, what should change and a dated source or observation. For a display bug, include the device, browser and steps to reproduce it. Remove personal location details from screenshots. If you offer a photo, include its creator, source and explicit reuse terms.

## Reuse

The [MIT License](LICENSE) covers the maintainer’s original software. It does not grant rights to third-party components, maps, photos, thumbnails, guide content or branding. To reuse the renderer for another area, keep the applicable software notices and supply your own cleared data and imagery. Before distributing a build, check the [third-party notices](THIRD_PARTY_NOTICES.md) and [file-by-file image inventory](research/place-photos/RIGHTS.md). Some images have no recorded reuse permission.
