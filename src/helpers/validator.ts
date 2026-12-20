import type { GeoJSON, Geometry } from 'geojson';

class InputError extends Error {
  constructor(
    message = 'Unsupported GeoJSON type. Only LineString and MultiLineString Features or Geometries are allowed'
  ) {
    super(message);
    this.name = 'InputError';
    Object.setPrototypeOf(this, InputError.prototype);
  }
}

/**
 * Validates a GeoJSON Geometry to check for unsupported types
 *
 * @param {Geometry} geometry
 */
function validateGeoJSONGeometry(geometry: Geometry | null | undefined): void {
  const validGeometryTypes = ['LineString', 'MultiLineString'];

  if (!geometry || !validGeometryTypes.includes(geometry.type)) {
    throw new InputError();
  }
}

/**
 * Validates the GeoJSON input to check for unsupported types
 *
 * @export
 * @param {GeoJSON} geojson
 */
export function validateGeoJSONInput(geojson: GeoJSON): void {
  if (!geojson || typeof geojson !== 'object') {
    throw new InputError();
  }

  switch (geojson.type) {
    case 'Feature':
      validateGeoJSONGeometry(geojson.geometry);
      break;
    case 'LineString':
    case 'MultiLineString':
      validateGeoJSONGeometry(geojson);
      break;
    default:
      throw new InputError();
  }
}
