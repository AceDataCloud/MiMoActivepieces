import { createPiece } from '@activepieces/pieces-framework';
import { completeTextAction } from './lib/actions/complete-text';
import { aceAuth } from './lib/auth';

export const aceMiMo = createPiece({
  displayName: 'Ace Data Cloud MiMo',
  description: 'Run a MiMo 2.6 text completion with an Ace Data Cloud application key.',
  logoUrl: 'https://cdn.acedata.cloud/uploads/4a3cfcb5-0e88-4fa8-aa9b-3deffa5fb12a.svg',
  authors: ['Ace Data Cloud'],
  minimumSupportedRelease: '0.94.0',
  auth: aceAuth,
  actions: [completeTextAction],
  triggers: []
});
