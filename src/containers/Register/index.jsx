import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { api } from '../../services/api';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

import {
  Container,
  Form,
  InputContainer,
  LeftContainer,
  RightContainer,
  Title,
  Link,
} from './styles';
import Logo from '../../assets/logo.svg';
import { Button } from '../../components/Button';

export function Register() {
  const navigete = useNavigate();

  const schema = yup
    .object({
      name: yup.string().required('O nome é obrigatório!'),
      email: yup
        .string()
        .email('Digite um e-mail valido')
        .required('O seu e-mail é obrigatório!'),
      password: yup
        .string()
        .min(6, 'A senha deve ter pele menos 6 caracteres')
        .required('Coloque a sua senha!'),
      confirmPassword: yup
        .string()
        .oneOf([yup.ref('password')], 'As senhas devem ser iguais')
        .required('Confirme a sua senha!'),
    })
    .required();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });
  const onSubmit = async (data) => {
    try {
      const { status } = await api.post(
        '/users',
        {
          name: data.name,
          email: data.email,
          password: data.password,
        },
        {
          validateStatus: () => true,
        },
      );
      if (status === 200 || status === 201) {
        setTimeout(() => {
          navigete('/login');
        }, 2000);
        toast.success('Conta criada com sucesso!');
      } else if (status === 400) {
        toast.error('Email ja cadastrado, Faça o login para continuar');
      } else {
        throw new Error();
      }
    } catch (error) {
      toast.error('Falha no sistema, tente novamente');
    }
  };
  return (
    <Container>
      <LeftContainer></LeftContainer>
      <RightContainer>
        <Title>Criar Conta</Title>

        <Form onSubmit={handleSubmit(onSubmit)}>
          <InputContainer>
            <label>Nome</label>
            <input type="text" {...register('name')} />
            <p>{errors?.name?.message}</p>
          </InputContainer>

          <InputContainer>
            <label>Email</label>
            <input type="email" {...register('email')} />
            <p>{errors?.email?.message}</p>
          </InputContainer>

          <InputContainer>
            <label>Senha</label>
            <input type="password" {...register('password')} />
            <p>{errors?.password?.message}</p>

            <InputContainer>
              <label>Confirmar Senha</label>
              <input type="password" {...register('confirmPassword')} />
              <p>{errors?.confirmPassword?.message}</p>
            </InputContainer>
          </InputContainer>
          <Button type="submit">ENTRAR</Button>
        </Form>
        <p>
          Já possui conta? <Link to="/login">Clique aqui.</Link>
        </p>
      </RightContainer>
    </Container>
  );
}
