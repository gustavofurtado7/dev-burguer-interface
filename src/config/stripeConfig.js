import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe(
  'pk_test_51UfLOzLhBzL4CpqJjp8XwcYn4gHGY69On1OmbVog5RBUDKZ4MRJYI8O3mQCjINo4MRbjxNapky53twxNxlSyUGau00tmm8SIwQ',
);

export default stripePromise;
