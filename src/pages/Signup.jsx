import {
  Button,
  Card,
  Container,
  PasswordInput,
  Select,
  TextInput,
  Title,
} from "@mantine/core";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
  });

  const handleChange = (field, value) => {

    setFormData({
      ...formData,
      [field]: value,
    });

  };

  const handleSignup = () => {

    localStorage.setItem(
      "user",
      JSON.stringify(formData)
    );

    alert("Signup successful!");

    navigate("/login");

  };

  return (
    <Container size="xs" py={80}>

      <Card shadow="md" padding="xl">

        <Title order={2} mb="lg" ta="center">
          Signup
        </Title>

        <TextInput
          label="Name"
          placeholder="Enter name"
          mb="md"
          value={formData.name}
          onChange={(e) =>
            handleChange("name", e.target.value)
          }
        />

        <TextInput
          label="Email"
          placeholder="Enter email"
          mb="md"
          value={formData.email}
          onChange={(e) =>
            handleChange("email", e.target.value)
          }
        />

        <PasswordInput
          label="Password"
          placeholder="Enter password"
          mb="md"
          value={formData.password}
          onChange={(e) =>
            handleChange("password", e.target.value)
          }
        />

        <Select
          label="Role"
          placeholder="Select role"
          mb="lg"
          data={[
            "Admin",
            "Field Worker",
          ]}
          value={formData.role}
          onChange={(value) =>
            handleChange("role", value || "")
          }
        />

        <Button
          fullWidth
          onClick={handleSignup}
        >
          Signup
        </Button>

      </Card>

    </Container>
  );
}

export default Signup;