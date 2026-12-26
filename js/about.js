// The About page: what Triv-ia is and where its pictures and maps come from. Nothing to do here but the usual visit.
import { registerServiceWorker } from './shared/pwa.js';
import { trackVisit } from './shared/telemetry.js';

registerServiceWorker();
trackVisit();
