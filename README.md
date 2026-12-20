# geohashes-along

Find the geohashes of a given precision along a GeoJSON `LineString` or `MultiLineString` Geometry or Feature.

## Installation

```sh
bun add geohashes-along
# or
npm install geohashes-along
```

## Usage

ESM:

```js
import { getGeohashesAlong } from 'geohashes-along';
```

CommonJS:

```js
const { getGeohashesAlong } = require('geohashes-along');
```

Example:

```js
const lineString = {
  type: 'LineString',
  coordinates: [
    [-5.646972656250001, 36.679433365517774],
    [-5.52103918210534, 36.67588866176514],
  ],
};

const geohashes = getGeohashesAlong(lineString, 5);
// ['eyebx', 'eys08', 'eys09', 'eys0d']
```

## API

### `getGeohashesAlong(feature, precision)`

Returns a deduplicated list of geohashes along a `LineString` or `MultiLineString` GeoJSON `Feature` or `Geometry`.

- `feature`: `Feature<LineString | MultiLineString> | LineString | MultiLineString`
- `precision`: `number` (integer from `1` to `12`)
- Returns: `string[]`
- Throws `InputError` on `null`, `undefined`, non-object inputs, `Feature` with `geometry: null`, or unsupported GeoJSON types.
- Throws `RangeError` if `precision` is not an integer between `1` and `12`.

### `getGeohashesAlongLineString(lineString, precision)`

Returns a deduplicated list of geohashes along a `LineString` geometry. Single-coordinate lines return the geohash containing that coordinate; empty lines return `[]` (after validating `precision`).

- `lineString`: `LineString`
- `precision`: `number` (integer from `1` to `12`)
- Returns: `string[]`

### `getGeohashesAlongMultiLineString(multiLineString, precision)`

Returns a deduplicated list of geohashes along a `MultiLineString` geometry.

- `multiLineString`: `MultiLineString`
- `precision`: `number` (integer from `1` to `12`)
- Returns: `string[]`

## Development

```sh
bun install
bun run check     # lint, format, typecheck (Vite+)
bun run coverage  # Vitest with v8 coverage
bun run build     # ESM + CJS bundles and .d.mts/.d.cts declarations
```
