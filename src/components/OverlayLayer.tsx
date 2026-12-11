import { OverlayLayer as CoreDataOverlayLayer } from '@performant-software/core-data';
import { MapStyles } from '@performant-software/geospatial';
import { GeoJSONLayer } from '@peripleo/maplibre';
import sanitizeHtml from 'sanitize-html';

interface Props {
  beforeId?: string;
  overlay: any;
}

/**
 * The map library's GeoJSON layer fills every feature that is not a point. A fill
 * closes a line into a shape, so a route overlay drew as filled shapes. This style
 * keeps the fill colour but makes the fill transparent for anything but polygons.
 */
const fillStyle = {
  ...MapStyles.fill,
  paint: {
    ...MapStyles.fill?.paint,
    'fill-opacity': [
      'match',
      ['geometry-type'],
      ['Polygon', 'MultiPolygon'],
      MapStyles.fill?.paint?.['fill-opacity'] ?? 0.2,
      0
    ]
  }
};

/**
 * The map shows credits as HTML, and site editors set them, so keep only text and
 * http(s) links.
 */
const toAttribution = (attribution?: string) => (attribution
  ? sanitizeHtml(attribution, {
    allowedTags: ['a'],
    allowedAttributes: { a: ['href', 'target', 'rel'] },
    allowedSchemes: ['http', 'https']
  })
  : undefined);

/**
 * Renders a map overlay. GeoJSON overlays are drawn here so that lines are not filled;
 * every other overlay type is drawn by the core-data component. Each overlay passes its
 * `attribution` from the site config, which the map's attribution control shows.
 */
const OverlayLayer = ({ beforeId, overlay }: Props) => {
  const attribution = toAttribution(overlay.attribution);

  if (overlay.layer_type === 'geojson') {
    return (
      <GeoJSONLayer
        attribution={attribution}
        id={overlay.name}
        data={overlay.content || overlay.url}
        fillStyle={fillStyle}
        pointStyle={MapStyles.point}
        strokeStyle={MapStyles.stroke}
      />
    );
  }

  return (
    <CoreDataOverlayLayer
      attribution={attribution}
      beforeId={beforeId}
      overlay={overlay}
    />
  );
};

export default OverlayLayer;
