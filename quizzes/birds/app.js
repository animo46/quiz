// Name the Bird: the wording. The round itself is in js/shared/photo-rounds.js.
import { BIRDS } from './data.js';
import { PHOTOS } from './photos.js';
import { startPhotoRounds } from '../../js/shared/photo-rounds.js';

startPhotoRounds({
  id: 'birds',
  title: 'Name the Bird',
  featureTitle: 'Feather by Feather',
  word: 'bird', words: 'birds',
  entries: BIRDS,
  photos: PHOTOS,
});
