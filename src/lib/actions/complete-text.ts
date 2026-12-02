import { createAction, Property } from '@activepieces/pieces-framework';
import { aceAuth } from '../auth';
import { completeText } from '../client';

export const completeTextAction = createAction({
  name: 'complete_text',
  displayName: 'Complete text with MiMo 2.6',
  description: 'Send one confirmed prompt and return the final answer and reported token usage.',
  auth: aceAuth,
  props: {
    prompt: Property.LongText({ displayName: 'Text prompt', required: true }),
    model: Property.StaticDropdown({
      displayName: 'MiMo model',
      description: 'Select Pro or Flash. Model choice affects the price.',
      required: false,
      defaultValue: 'mimo-v2.6-pro',
      options: { options: [
        { label: 'MiMo 2.6 Pro', value: 'mimo-v2.6-pro' },
        { label: 'MiMo 2.6 Flash', value: 'mimo-v2.6-flash' }
      ] }
    }),
    confirmed: Property.Checkbox({
      displayName: 'Confirm billable request',
      description: 'Confirm before sending the prompt.',
      required: false
    })
  },
  async run({ auth, propsValue }) {
    return completeText(propsValue, auth.secret_text);
  }
});
