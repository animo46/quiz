// Name the Fish: the wording. The round itself is in js/shared/photo-rounds.js.
import { FISH } from './data.js';
import { PHOTOS } from './photos.js';
import { startPhotoRounds } from '../../js/shared/photo-rounds.js';

startPhotoRounds({
  id: 'fish',
  title: 'Name the Fish',
  featureTitle: 'Gone Fishing',
  word: 'fish', words: 'fish',
  entries: FISH,
  photos: PHOTOS,
});
