import styled, { keyframes } from 'styled-components';

const spin = keyframes`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 24px;
  background-color: ${({ theme }) => theme.darkWhite};

  .checkout-form {
    width: 100%;
    max-width: 500px;
    background: ${({ theme }) => theme.white};
    box-shadow: 0px 4px 20px rgba(0, 0, 0, 0.08);
    border-radius: 12px;
    padding: 36px;
  }

  .submit-button {
    background: ${({ theme }) => theme.purple};
    font-family: Arial, sans-serif;
    color: ${({ theme }) => theme.white};
    border-radius: 6px;
    border: 0;
    padding: 12px 16px;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s ease;
    box-shadow: 0px 4px 5.5px 0px rgba(0, 0, 0, 0.07);
    width: 100%;
    margin-top: 24px;

    &:hover:not(:disabled) {
      filter: brightness(1.1);
    }

    &:disabled {
      opacity: 0.5;
      cursor: default;
    }
  }

  .payment-message {
    color: ${({ theme }) => theme.errorRed};
    font-size: 14px;
    line-height: 20px;
    padding-top: 12px;
    text-align: center;
  }

  .spinner {
    width: 20px;
    height: 20px;
    border: 3px solid rgba(255, 255, 255, 0.3);
    border-top-color: ${({ theme }) => theme.white};
    border-radius: 50%;
    animation: ${spin} 0.8s linear infinite;
  }
`;
