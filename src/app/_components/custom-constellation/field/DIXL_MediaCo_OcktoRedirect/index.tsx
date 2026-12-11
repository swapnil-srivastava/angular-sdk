import { FieldValueList, Text, withConfiguration } from '@pega/cosmos-react-core';

import type { PConnFieldProps } from './PConnProps';
import './create-nonce';

import StyledDixlMediaCoOcktoRedirectWrapper from './styles';

interface DixlMediaCoOcktoRedirectProps extends PConnFieldProps {
  ocktoAppUrl?: string;
  variant?: any;
}

// Pega's own UI (App Studio preview, the Pega portal) only shows what this step does.
// The redirect to the Ockto app and the submit on return happen in the Angular app,
// whose component map renders DIXL_MediaCo_OcktoRedirect with its own Angular component.
function DixlMediaCoOcktoRedirect(props: DixlMediaCoOcktoRedirectProps) {
  const { value, label, hideLabel = false, testId, ocktoAppUrl, variant = 'inline' } = props;

  const status = value ? `Ockto reference: ${value}` : `The customer is sent to the Ockto app${ocktoAppUrl ? ` (${ocktoAppUrl})` : ''} and returns here.`;

  return (
    <StyledDixlMediaCoOcktoRedirectWrapper>
      <FieldValueList
        variant={hideLabel ? 'stacked' : variant}
        data-testid={testId}
        fields={[{ id: '1', name: hideLabel ? '' : label, value: <Text>{status}</Text> }]}
      />
    </StyledDixlMediaCoOcktoRedirectWrapper>
  );
}

export default withConfiguration(DixlMediaCoOcktoRedirect);
