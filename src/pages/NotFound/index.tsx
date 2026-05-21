import { Link } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { ROUTES } from '@/config/routes';

export const NotFoundPage = () => (
  <Container className="py-8">
    <h1 className="text-2xl font-bold">404</h1>
    <p>Página não encontrada.</p>
    <Link to={ROUTES.home} className="underline">
      Voltar para a home
    </Link>
  </Container>
);
