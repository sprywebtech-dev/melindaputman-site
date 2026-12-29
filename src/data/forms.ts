import type { Field } from '../components/ui/Form.astro';

/** `formName` appears in the email subject and first line, and must match REQUIRED in worker/index.js. */
export const CONTACT_FORM = {
  formName: 'Contact Form',
  fields: [
    { name: 'name', label: 'Name', placeholder: 'Name*', required: true, autocomplete: 'name' },
    { name: 'email', label: 'Email', type: 'email', placeholder: 'Email*', required: true, autocomplete: 'email' },
    { name: 'phone', label: 'Phone (optional)', type: 'tel', placeholder: 'Phone (optional)', autocomplete: 'tel' },
    { name: 'message', label: 'Message', type: 'textarea', placeholder: 'Message*...', required: true },
  ] satisfies Field[] as Field[],
};
