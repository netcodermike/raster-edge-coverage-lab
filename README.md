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

## Raster coverage log

Compare sampling modes on the same triangle and track approximation error.

Use **Save reading** below the workspace to record up to six results per tab. Name each run, filter unchanged rows or move the last column to the front as a new baseline. Deltas use rounded display values with matching units. Download the full table as an offline HTML report before leaving the page. The report contains your saved text and numbers, so check the contents before sharing. Reloading clears the in-memory notebook.

![Comparison of two readings](docs/notebook.webp)
