import {
  Button,
  Card,
  Container,
  Select,
  TextInput,
  Textarea,
  Title,
} from "@mantine/core";

import axios from "axios";
import { useState } from "react";

function WorkerDashboard() {

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    village: "",
    activity: "",
    notes: "",
  });

  const handleChange = (field, value) => {
    setFormData({
      ...formData,
      [field]: value,
    });
  };

  const handleSubmit = async () => {

  try {

    const response = await axios.post(
      "http://localhost:5000/submit",
      formData
    );

    console.log(response.data);

    alert("Form submitted successfully!");

  } catch (error) {

    console.error(error);

    alert("Something went wrong!");

  }

};

  return (
    <Container size="sm" py={40}>
      <Card shadow="md" padding="xl" radius="md">

        <Title order={2} mb="lg">
          Field Worker Form
        </Title>

        <TextInput
          label="Beneficiary Name"
          placeholder="Enter name"
          mb="md"
          value={formData.name}
          onChange={(e) =>
            handleChange("name", e.target.value)
          }
        />

        <TextInput
          label="Age"
          placeholder="Enter age"
          mb="md"
          value={formData.age}
          onChange={(e) =>
            handleChange("age", e.target.value)
          }
        />

        <TextInput
          label="Village"
          placeholder="Enter village"
          mb="md"
          value={formData.village}
          onChange={(e) =>
            handleChange("village", e.target.value)
          }
        />

        <Select
          label="Activity Type"
          placeholder="Select activity"
          data={[
            "Farmer Training",
            "Medical Camp",
            "Food Distribution",
          ]}
          mb="md"
          value={formData.activity}
          onChange={(value) =>
            handleChange("activity", value)
          }
        />

        <Textarea
          label="Notes"
          placeholder="Enter additional notes"
          mb="lg"
          value={formData.notes}
          onChange={(e) =>
            handleChange("notes", e.target.value)
          }
        />

        <Button
          fullWidth
          onClick={handleSubmit}
        >
          Submit
        </Button>

      </Card>
    </Container>
  );
}

export default WorkerDashboard;