      import { useEffect, useState } from "react";

      import axios from "axios";
      import {
        BarChart,
        Bar,
        XAxis,
        YAxis,
        Tooltip,
        ResponsiveContainer,
      } from "recharts";

      import {
        Select,
        TextInput,
        Card,
        Container,
        Grid,
        Table,
        Text,
        Title,
      } from "@mantine/core";

      function AdminDashboard() {

        const [submissions, setSubmissions] = useState([]);
        const [search, setSearch] = useState("");
        const [activityFilter, setActivityFilter] = useState("All");

        const fetchSubmissions = async () => {

          try {

            const response = await axios.get(
              "http://localhost:5000/submissions"
            );

            setSubmissions(response.data);

          } catch (error) {

            console.error(error);

          }

        };

        useEffect(() => {
          fetchSubmissions();
        }, []);

        const totalSubmissions = submissions.length;

        const totalVillages = new Set(
          submissions.map((item) => item.village)
        ).size;

        const totalActivities = new Set(
          submissions.map((item) => item.activity)
        ).size;

        const filteredSubmissions = submissions.filter(
      (item) => {

        const matchesSearch =
          item.name.toLowerCase().includes(
            search.toLowerCase()
          );

        const matchesActivity =
          activityFilter === "All" ||
          item.activity === activityFilter;

        return matchesSearch && matchesActivity;

      }
    );

        const activityData = [];

      submissions.forEach((item) => {

        const existing = activityData.find(
          (data) => data.activity === item.activity
        );

        if (existing) {
          existing.count += 1;
        } else {
          activityData.push({
            activity: item.activity,
            count: 1,
          });
        }

      });

        return (
          <Container size="lg" py={40}>

            <Title order={2} mb="lg">
              Admin Dashboard
            </Title>

            <Grid mb="xl">

              <Grid.Col span={4}>
                <Card shadow="md" padding="lg">
                  <Text size="sm" c="dimmed">
                    Total Submissions
                  </Text>

                  <Title order={2}>
                    {totalSubmissions}
                  </Title>
                </Card>
              </Grid.Col>

              <Grid.Col span={4}>
                <Card shadow="md" padding="lg">
                  <Text size="sm" c="dimmed">
                    Villages Covered
                  </Text>

                  <Title order={2}>
                    {totalVillages}
                  </Title>
                </Card>
              </Grid.Col>

              <Grid.Col span={4}>
                <Card shadow="md" padding="lg">
                  <Text size="sm" c="dimmed">
                    Activity Types
                  </Text>

                  <Title order={2}>
                    {totalActivities}
                  </Title>
                </Card>
              </Grid.Col>

            </Grid>
            <Card shadow="md" padding="lg" mb="xl">

        <Title order={3} mb="md">
          Activity Analytics
        </Title>

        <div style={{ width: "100%", height: 300 }}>

          <ResponsiveContainer>

            <BarChart data={activityData}>

              <XAxis dataKey="activity" />

              <YAxis />

              <Tooltip />

              <Bar dataKey="count" />

            </BarChart>

          </ResponsiveContainer>

        </div>

      </Card>

            <TextInput
    placeholder="Search by beneficiary name"
    mb="md"
    value={search}
    onChange={(e) =>
      setSearch(e.target.value)
    }
  />

  <Select
    label="Filter by Activity"
    mb="md"
    value={activityFilter}
    onChange={(value) =>
      setActivityFilter(value || "All")
    }
    data={[
      "All",
      "Farmer Training",
      "Medical Camp",
      "Food Distribution",
    ]}
  />

            <Card shadow="md" padding="lg">

              <Table striped highlightOnHover>

                <Table.Thead>
                  <Table.Tr>
                    <Table.Th>Name</Table.Th>
                    <Table.Th>Age</Table.Th>
                    <Table.Th>Village</Table.Th>
                    <Table.Th>Activity</Table.Th>
                  </Table.Tr>
                </Table.Thead>

                <Table.Tbody>

                  {filteredSubmissions.map((item, index) => (
                    <Table.Tr key={index}>

                      <Table.Td>{item.name}</Table.Td>
                      <Table.Td>{item.age}</Table.Td>
                      <Table.Td>{item.village}</Table.Td>
                      <Table.Td>{item.activity}</Table.Td>

                    </Table.Tr>
                  ))}

                </Table.Tbody>

              </Table>

            </Card>

          </Container>
        );
      }

      export default AdminDashboard;