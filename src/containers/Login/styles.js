import styled from 'styled-components';
import { Link as ReactLink } from 'react-router-dom';

import BackgroundLogin from '../../assets/background-login.svg';
import Background from '../../assets/background.svg';

export const Container = styled.div`
  display: flex;
  height: 100vh;
  width: 100vw;
  background-color: #252525;
`;

export const LeftContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;

  height: 100%;
  width: 100%;
  max-width: 50%;

  img {
    width: 80%;
  }

  background: url('${BackgroundLogin}');
  background-position: center;
  background-size: cover;
`;

export const RightContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;

  height: 100%;
  width: 100%;
  max-width: 50%;

  background: url('${Background}');
  background-position: center;
  background-size: cover;

  p {
    font-size: 16px;
    font-weight: 600;
    color: #ffffff;
  }

  a {
    text-decoration: underline;
  }
`;

export const Title = styled.h2`
  font-family: 'Road Rage', sans-serif;
  font-size: 40px;
  color: #ffffff;

  span {
    font-family: 'Road Rage', sans-serif;
    color: #9758a6;
  }
`;

export const Form = styled.form`
  display: flex;
  justify-content: center;
  flex-direction: column;
  gap: 20px;
  padding: 20px;

  width: 100%;
  max-width: 400px;
`;

export const InputContainer = styled.div`
  display: flex;
  justify-content: center;
  flex-direction: column;
  padding: 5px;
  gap: 5px;

  input {
    width: 100%;
    height: 42px;
    border: none;
    border-radius: 5px;
    padding: 0 16px;
  }

  label {
    font-size: 16px;
    font-weight: 600;
    color: #ffffff;
  }

  p {
    font-size: 15px;
    font-weight: 600;
    color: #ee4242;
    line-height: 120%;
    height: 30px;
  }
`;

export const Link = styled(ReactLink)`
  text-decoration: none;
  color: #ffffff;
`;
