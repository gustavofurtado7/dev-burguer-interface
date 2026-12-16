import styled from 'styled-components';

export const ContainerButton = styled.button`
    background-color: ${({ theme }) => theme.purple};
    width: 100%;
    border: 0;
    border-radius: 5px;
    font-size: 30px;
    color: ${({ theme }) => theme.white};

    &:hover {
        background-color: ${({ theme }) => theme.secondDarkPurple};
    }
`;
