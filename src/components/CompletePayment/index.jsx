import { useStripe } from '@stripe/react-stripe-js';
import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useCart } from '../../hooks/CartContext';
import { Container } from './styles';

const STATUS_CONTENT = {
  loading: {
    icon: '...',
    iconColorKey: 'purple',
    title: 'Verificando pagamento...',
    text: 'Aguarde enquanto confirmamos o status do seu pagamento.',
    redirectPath: '/',
    redirectLabel: 'Voltar para a Home',
  },
  succeeded: {
    icon: '✓',
    iconColorKey: 'successGreen',
    title: 'Pagamento realizado com sucesso!',
    text: 'Obrigado pelo seu pedido! Ele já está sendo preparado.',
    redirectPath: '/',
    redirectLabel: 'Voltar para a Home',
  },
  processing: {
    icon: '!',
    iconColorKey: 'warningOrange',
    title: 'Pagamento em processamento',
    text: 'Seu pagamento está sendo processado. Assim que for confirmado, você será notificado.',
    redirectPath: '/',
    redirectLabel: 'Voltar para a Home',
  },
  requires_payment_method: {
    icon: '✕',
    iconColorKey: 'errorRed',
    title: 'Pagamento não concluído',
    text: 'Não foi possível processar o pagamento. Por favor, tente novamente.',
    redirectPath: '/carrinho',
    redirectLabel: 'Voltar para o carrinho',
  },
  default: {
    icon: '✕',
    iconColorKey: 'errorRed',
    title: 'Algo deu errado',
    text: 'Não foi possível verificar o status do pagamento.',
    redirectPath: '/carrinho',
    redirectLabel: 'Voltar para o carrinho',
  },
};

export function CompletePayment() {
  const stripe = useStripe();
  const [searchParams] = useSearchParams();
  const { clearCart } = useCart();

  const clientSecret = searchParams.get('payment_intent_client_secret');
  const [status, setStatus] = useState(clientSecret ? 'loading' : 'default');
  const [paymentIntentId, setPaymentIntentId] = useState(null);
  const clearCartRef = useRef(clearCart);
  clearCartRef.current = clearCart;

  useEffect(() => {
    if (!stripe || !clientSecret) {
      return;
    }

    let isMounted = true;

    stripe.retrievePaymentIntent(clientSecret).then(({ paymentIntent }) => {
      if (!isMounted) {
        return;
      }

      if (!paymentIntent) {
        setStatus('default');
        return;
      }

      setPaymentIntentId(paymentIntent.id);
      setStatus(
        STATUS_CONTENT[paymentIntent.status] ? paymentIntent.status : 'default',
      );

      if (paymentIntent.status === 'succeeded') {
        clearCartRef.current();
      }
    });

    return () => {
      isMounted = false;
    };
  }, [stripe, clientSecret]);

  const content = STATUS_CONTENT[status] || STATUS_CONTENT.default;

  return (
    <Container $iconColorKey={content.iconColorKey}>
      <div className="status-card" id="payment-status">
        <div className="status-icon" aria-hidden="true">
          {content.icon}
        </div>
        <h1 id="status-text">{content.title}</h1>
        <p>{content.text}</p>
        {paymentIntentId && (
          <div className="details-table">
            <div className="detail-row">
              <span className="label">ID do pagamento</span>
              <span className="value">{paymentIntentId}</span>
            </div>
            <div className="detail-row">
              <span className="label">Status</span>
              <span className="value">{status}</span>
            </div>
          </div>
        )}
        <Link className="action-link" to={content.redirectPath}>
          {content.redirectLabel}
        </Link>
      </div>
    </Container>
  );
}
