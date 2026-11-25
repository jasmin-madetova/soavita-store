import { Button, Container, Text } from "@mantine/core";
import { Link } from "react-router-dom";
import { ROUTES } from "../../routes/routes";

const NotFoundPage = () => (
  <Container size="xl" className="page-container not-found">
    <Text className="eyebrow dark-eyebrow">404 · НЕ ТУДА</Text>
    <h1>Эта страница<br />не найдена</h1>
    <Button component={Link} to={ROUTES.HOME} radius="md">На главную</Button>
  </Container>
);
export default NotFoundPage;
