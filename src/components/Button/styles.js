import styled from "styled-components";

export const ContainerButton = styled.button`
    width: 100%;
    height: 52px;
    border: none;
    border-radius: 5px;
    background-color: ${({ theme }) => theme.purple};
    font-family: ${({ theme }) => theme.roadRageFont};
    font-size: 30px;
    color: ${({ theme }) => theme.white};

    &:hover {
        background-color: ${({ theme }) => theme.secondDarkPurple};

    }
`