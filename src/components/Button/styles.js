import styled from 'styled-components';

export const ContainerButton = styled.button`
  background-color: #9758a6;
  color: #ffffff;
  height: 52px;
  width: 100%;
  text-align: center;
  font-family: 'Road Rage', sans-serif;
  border: none;
  border-radius: 5px;
  font-size: 30px;
  margin-top: 10px;

  &:hover {
    background-color: #6f357c;
    background-image: url("data:image/svg+xml,%3csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3e%3crect width='100%25' height='100%25' fill='none' rx='5' ry='5' stroke='white' stroke-width='2' stroke-dasharray='6%2c 14' stroke-dashoffset='10' stroke-linecap='square'/%3e%3c/svg%3e");
    border-radius: 5px;
  }
`;
