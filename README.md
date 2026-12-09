# Raster Edge Coverage Lab

Choose **Sixteen samples per pixel** for a 4 × 4 subpixel grid. Turn off **Show sample dots** to compare the coverage shading by itself.

Move triangle vertices over a pixel grid and compare coverage with center sampling and multisampling.

[Open the browser app](https://surfingcoder.com/apps/raster-edge-coverage-lab/)

![Browser capture of the working app](docs/demo.webp)

Drag a vertex on the grid or enter coordinates with the input fields. X increases to the right and Y upward. Select the coverage rule, then compare estimated area against the triangle’s geometric area. A dot marks each sample checked in the visible view.

## Run locally

From the repository root, run `python -m http.server 8000` and open [localhost:8000](http://localhost:8000/). All inputs are processed in the browser.

## Verify

Run `node --test` with Node.js 22 or newer.
