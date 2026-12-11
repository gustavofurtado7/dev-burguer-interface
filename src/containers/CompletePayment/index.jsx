import { Elements } from '@stripe/react-stripe-js';
import { CompletePayment as CompletePaymentContent } from '../../components';
import stripePromise from '../../config/stripeConfig';

export function CompletePayment() {
  return (
    <Elements stripe={stripePromise}>
      <CompletePaymentContent />
    </Elements>
  );
}
