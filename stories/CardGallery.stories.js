// Componenti/Card gallery — markup from DESIGN.md § Card (Gallery) and skill/HTML.md. Styles come from styles/*.css, unchanged.
// The tile is one <a>: the picture, then the lead with its tags in capitals, then the title. The grid is the container rule .card-gallery-grid.
// Hover and focus round the tile (from 1024px it stays square and the wash lifts): CSS, no press state in the DS.
import { galleryGrid, TILES } from './_fixtures.js';

export default {
  title: 'Componenti/Card gallery',
  render: ({ title }) => galleryGrid(TILES.map((t, i) => (i === 0 ? { ...t, title } : t))),
  args: { title: TILES[0].title },
};

export const Default = {};
export const Single = { render: ({ title }) => galleryGrid([{ ...TILES[0], title }]) };
export const Focus = { play: ({ canvasElement }) => canvasElement.querySelector('a.card-gallery').focus() };
