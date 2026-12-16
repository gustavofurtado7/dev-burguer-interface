import styled from 'styled-components';
import { Link as ReactLink } from 'react-router-dom';

import Background from '../../assets/background.svg';
import BackgroundLogin from '../../assets/background-login.svg';

export const Container = styled.div`
  display: flex;
  height: 100vh;
  width: 100vw;
`;
export const LeftContainer = styled.div`
  background: url("${BackgroundLogin}");
  background-size: cover;
  background-position: center;

  height: 100%;
  width: 100%;
  max-width: 50%;

  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 60%;
  }
`;
export const RightContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;

  height: 100%;
  width: 100%;
  max-width: 50%;

  background: url("${Background}");
  background-color: ${({ theme }) => theme.darkBlack};

  #register{
    color: ${({ theme }) => theme.white};
    font-size: 18px;
    font-weight: 800;
    text-align: center;
    width: 100%;

  a{
        text-decoration: underline;
    }
  }
`;
export const Title = styled.h2`
    font-family: ${({ theme }) => theme.roadRageFont};
    font-size: 40px;
    font-weight: 400;
    color: ${({ theme }) => theme.white};

    span {
        color: ${({ theme }) => theme.purple};
        font-family: ${({ theme }) => theme.roadRageFont};
    }
`;

export const Form = styled.form`
    display: flex;
    flex-direction: column;
    gap: 20px;
    padding: 20px;
    width: 100%;
    max-width: 400px;
`;

export const RequestError = styled.p`
  color: ${({ theme }) => theme.darkRed};
  font-size: 14px;
  font-weight: 600;
  margin: 0;
`;

export const InputContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    width: 100%;

    input {
        width: 100%;
        border: none;
        height: 52px;
        border-radius: 5px;
        padding: 0 16px;
    }

    label {
        font-size: 18px;
        font-weight: 600;
        color: ${({ theme }) => theme.white};
    }

    p {
      font-size: 14px;
      line-height: 80%;
      color: ${({ theme }) => theme.darkRed};
      font-weight: 600;
      height: 10px;
    }
`;

export const Link = styled(ReactLink)`
  text-decoration: underline;
  color: ${({ theme }) => theme.white};
`