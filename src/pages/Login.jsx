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

    function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("");

    const handleLogin = () => {

        if (
        email === "admin@gmail.com" &&
        password === "123456" &&
        role === "Admin"
        ) {

        navigate("/admin");

        }

        else if (
        email === "worker@gmail.com" &&
        password === "123456" &&
        role === "Field Worker"
        ) {

        navigate("/worker");

        }

        else {

        alert("Invalid credentials");

        }

    };

    return (
        <Container size="xs" py={80}>

        <Card shadow="md" padding="xl">

            <Title order={2} mb="lg" ta="center">
            Login
            </Title>

            <TextInput
            label="Email"
            placeholder="Enter email"
            mb="md"
            value={email}
            onChange={(e) =>
                setEmail(e.target.value)
            }
            />

            <PasswordInput
            label="Password"
            placeholder="Enter password"
            mb="md"
            value={password}
            onChange={(e) =>
                setPassword(e.target.value)
            }
            />

            <Select
            label="Select Role"
            placeholder="Choose role"
            mb="lg"
            data={[
                "Admin",
                "Field Worker",
            ]}
            value={role}
            onChange={(value) =>
                setRole(value || "")
            }
            />

            <Button
            fullWidth
            onClick={handleLogin}
            >
            Login
            </Button>

        </Card>

        </Container>
    );
    }

    export default Login;