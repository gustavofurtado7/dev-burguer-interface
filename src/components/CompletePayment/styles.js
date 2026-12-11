import styled from 'styled-components';

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 24px;
  background-color: #f4f4f4;

  .status-card {
    width: 100%;
    max-width: 480px;
    background: #ffffff;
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
      color: #ffffff;
      background-color: ${(props) => props.$iconColor || '#9758a6'};
    }

    h1 {
      font-size: 24px;
      color: #333333;
    }

    p {
      font-size: 16px;
      color: #666666;
      line-height: 1.5;
    }

    .details-table {
      width: 100%;
      border-top: 1px solid #eeeeee;
      border-bottom: 1px solid #eeeeee;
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
          color: #888888;
        }

        .value {
          color: #333333;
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
    background-color: #9758a6;
    color: #ffffff;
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
