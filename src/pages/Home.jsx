import {
  Button,
  Card,
  Container,
  Grid,
  Group,
  Text,
  Title,
} from "@mantine/core";

import {
  MapPinned,
  BarChart3,
  Brain,
} from "lucide-react";

import TelanganaMap from "../components/TelanganaMap";

import { Link } from "react-router-dom";

function Home() {
  return (
    <Container size="lg" py={60}>

      <Group
        justify="space-between"
        mb={60}
      >

        <Title order={3}>
          Telangana NGO Board
        </Title>

        <Group>

          <Text
            component={Link}
            to="/"
            style={{
              cursor: "pointer",
              textDecoration: "none",
              color: "inherit",
            }}
          >
            Home
          </Text>

          <Text
            component={Link}
            to="/ngos"
            style={{
              cursor: "pointer",
              textDecoration: "none",
              color: "inherit",
            }}
          >
            NGOs
          </Text>

          <Text
            component="a"
            href="#about"
            style={{ cursor: "pointer" }}
          >
            About
          </Text>

          <Button
            component={Link}
            to="/signup"
            variant="outline"
            size="sm"
          >
            Signup
          </Button>

          <Button
            component={Link}
            to="/login"
            size="sm"
          >
            Login
          </Button>

        </Group>

      </Group>

      <Title
        order={1}
        ta="center"
        mb="md"
      >
        Empowering Telangana NGOs
        Through Intelligent Field Analytics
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

            <MapPinned
              size={40}
              color="teal"
            />

            <Title
              order={3}
              mb="sm"
              mt="md"
            >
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

            <BarChart3
              size={40}
              color="teal"
            />

            <Title
              order={3}
              mb="sm"
              mt="md"
            >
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

            <Brain
              size={40}
              color="teal"
            />

            <Title
              order={3}
              mb="sm"
              mt="md"
            >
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

      <Title
        order={2}
        mt={80}
        mb="lg"
      >
        Telangana District Intelligence
      </Title>

      <TelanganaMap />

    </Container>
  );
}

export default Home;