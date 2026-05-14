import {
  Button,
  Card,
  Container,
  Grid,
  Group,
  Text,
  Title,
} from "@mantine/core";

import { Link } from "react-router-dom";

function Home() {
  return (
    <Container size="lg" py={60}>

      <Title
        order={1}
        ta="center"
        mb="md"
      >
        NGO Field Data Collection Dashboard
      </Title>

      <Text
        ta="center"
        c="dimmed"
        size="lg"
        mb={50}
      >
        A centralized platform for managing field
        worker submissions, activity tracking,
        analytics, and AI-powered reporting.
      </Text>

      <Group justify="center" mb={60}>

        <Button
          component={Link}
          to="/login"
          size="lg"
        >
          Field Worker Portal
        </Button>

        <Button
          component={Link}
          to="/login"
          variant="outline"
          size="lg"
        >
          Admin Dashboard
        </Button>

      </Group>

      <Grid>

        <Grid.Col span={4}>
          <Card shadow="md" padding="xl" radius="md">

            <Title order={3} mb="sm">
              Field Data Collection
            </Title>

            <Text c="dimmed">
              Submit beneficiary information,
              village updates, and activity reports
              directly from the field.
            </Text>

          </Card>
        </Grid.Col>

        <Grid.Col span={4}>
          <Card shadow="md" padding="xl" radius="md">

            <Title order={3} mb="sm">
              Analytics Dashboard
            </Title>

            <Text c="dimmed">
              Monitor submissions, track activities,
              and analyze regional engagement through
              interactive dashboards.
            </Text>

          </Card>
        </Grid.Col>

        <Grid.Col span={4}>
          <Card shadow="md" padding="xl" radius="md">

            <Title order={3} mb="sm">
              AI Insights
            </Title>

            <Text c="dimmed">
              Generate intelligent summaries and
              identify trends from NGO field data
              automatically.
            </Text>

          </Card>
        </Grid.Col>

      </Grid>

    </Container>
  );
}

export default Home;