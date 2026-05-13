import {
  Button,
  Card,
  Container,
  Group,
  Text,
  Title,
} from "@mantine/core";

import { Link } from "react-router-dom";

function Home() {
  return (
    <Container size="sm" py={80}>
      <Card shadow="md" padding="xl" radius="md">
        <Title order={1} mb="md">
          NGO Field Dashboard
        </Title>

        <Text c="dimmed" mb="xl">
          Manage beneficiary data, field activity updates,
          and AI-powered reports in one centralized platform.
        </Text>

        <Group>
          <Button
            component={Link}
            to="/worker"
          >
            Field Worker
          </Button>

          <Button
            component={Link}
            to="/admin"
            variant="outline"
          >
            Admin
          </Button>
        </Group>
      </Card>
    </Container>
  );
}

export default Home;