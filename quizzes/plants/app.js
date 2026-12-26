// Name the Plant: the wording. The round itself is in js/shared/photo-rounds.js.
import { PLANTS } from './data.js';
import { PHOTOS } from './photos.js';
import { startPhotoRounds } from '../../js/shared/photo-rounds.js';

startPhotoRounds({
  id: 'plants',
  title: 'Name the Plant',
  featureTitle: 'Leaf and Petal',
  word: 'plant', words: 'plants',
  entries: PLANTS,
  photos: PHOTOS,
});
