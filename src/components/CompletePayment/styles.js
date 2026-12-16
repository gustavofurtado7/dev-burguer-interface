import styled from 'styled-components';

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 24px;
  background-color: ${({ theme }) => theme.darkWhite};

  .status-card {
    width: 100%;
    max-width: 480px;
    background: ${({ theme }) => theme.white};
    border-radius: 12px;
    padding: 36px;
    box-shadow: 0px 4px 20px rgba(0, 0, 0, 0.08);
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 16px;

    .status-icon {
      width: 56px;
      height: 56px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 28px;
      font-weight: 700;
      color: ${({ theme }) => theme.white};
      background-color: ${({ theme, $iconColorKey }) => theme[$iconColorKey] || theme.purple};
    }

    h1 {
      font-size: 24px;
      color: ${({ theme }) => theme.charcoal};
    }

    p {
      font-size: 16px;
      color: ${({ theme }) => theme.mediumGray};
      line-height: 1.5;
    }

    .details-table {
      width: 100%;
      border-top: 1px solid ${({ theme }) => theme.lightestGray};
      border-bottom: 1px solid ${({ theme }) => theme.lightestGray};
      padding: 12px 0;
      display: flex;
      flex-direction: column;
      gap: 8px;
      font-size: 14px;

      .detail-row {
        display: flex;
        justify-content: space-between;
        gap: 12px;

        .label {
          color: ${({ theme }) => theme.gray};
        }

        .value {
          color: ${({ theme }) => theme.charcoal};
          font-weight: 600;
          word-break: break-all;
          text-align: right;
        }
      }
    }
  }

  .action-link {
    margin-top: 8px;
    display: inline-block;
    background-color: ${({ theme }) => theme.purple};
    color: ${({ theme }) => theme.white};
    padding: 12px 24px;
    border-radius: 6px;
    font-weight: 600;
    text-decoration: none;
    transition: filter 0.2s ease;

    &:hover {
      filter: brightness(1.1);
    }
  }
`;
