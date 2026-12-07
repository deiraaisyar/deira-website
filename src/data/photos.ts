// Photos in the gallery, in display order. Files live in public/assets/photography/.
const fuji = 'Fujifilm X-T30 III + XF 35mm F2';
const canon = 'Canon Prima Zoom 76 (film)';

const photo = (file: string, width: number, height: number, caption: string, camera: string) =>
  ({ src: `/assets/photography/${file}.jpg`, width, height, caption, camera });

export const photos = [
  photo('prayers', 933, 1400, 'Prayers beneath the temple towers', fuji),
  photo('garden', 1400, 928, 'Garden path, soft afternoon light', canon),
  photo('nandi', 933, 1400, 'Nandi, the quiet guardian', fuji),
  photo('window', 1400, 933, 'Laughter behind the window', fuji),
  photo('tuktuk', 933, 1400, 'A tuktuk waiting at the corner', fuji),
  photo('sea', 1400, 928, 'Where the afternoon meets the sea', canon),
  photo('plate', 933, 1400, 'Sharing a plate, sharing the moment', fuji),
  photo('visitors', 1400, 933, 'Visitors pausing to capture the moment', fuji),
  photo('pavilion', 1400, 928, 'A quiet pause in the pavilion', canon),
  photo('museum', 1400, 933, 'An evening stroll at Museum Sonobudoyo', fuji),
];
