import { ContactButtons, FormContextProvider } from '@cutting/react-hook-form-components';

import { contactFormProps } from '~/constants';

interface ContactFormProps {
  justify: 'flexStart' | 'center' | 'flexEnd';
}

export default function ContactForm({ justify }: ContactFormProps): JSX.Element {
  return (
    <FormContextProvider {...contactFormProps}>
      <ContactButtons callType="chat" justify={justify} />
    </FormContextProvider>
  );
}
