import styled from 'styled-components';
import BannerHamburguer from '../../assets/banner-hamburguer.svg';
import Background from '../../assets/background.svg';
import { Link } from 'react-router-dom';

export const Container = styled.div`
    width: 100%;
    min-height: 100vh;
    background-color: ${({ theme }) => theme.secondWhite};
        background: linear-gradient(
            rgba(255,255,255,0.5), 
            rgba(255,255,255,0.5)
            ),
        url('${Background}');
        height: 500px;

`;

export const Banner = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;

    background: url('${BannerHamburguer}') no-repeat;
    background-color: ${({ theme }) => theme.mainBlack};
    background-position: center;
    background-size: cover;
    width: 100%;

    h1{
        font-family: ${({ theme }) => theme.roadRageFont};
        font-size: 80px;
        line-height: 65px;
        color: ${({ theme }) => theme.darkWhite};
        position: absolute;
        right: 20%;
        top: 30%;

        span{
            display: block;
            color: ${({ theme }) => theme.white};
            font-size: 20px;
        }
    }
`;

export const CategoryMenu = styled.div`
    display: flex;
    justify-content: center;
    gap: 50px;
    margin-top: 30px;


`;

export const CategoryButton = styled(Link)`
    text-decoration: none;
    cursor: pointer;
    background: none;
    color: ${({ theme, isCategoryActive }) => (isCategoryActive ? theme.purple : theme.mutedGray)};
    font-size: 24px;
    font-weight: 500;
    padding-bottom: 5px;
    line-height: 20px;
    border: none;
    border-bottom: ${({ theme, isCategoryActive }) => isCategoryActive && `3px solid ${theme.purple}`};
 

`;

export const ProductsContainer = styled.div`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    padding: 40px;
    gap: 60px;
    justify-content: center;
    max-width: 1280px;
    margin: 50px auto 0;

`;
