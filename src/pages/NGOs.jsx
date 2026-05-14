    import {
    Card,
    Container,
    Grid,
    Text,
    TextInput,
    Title,
    } from "@mantine/core";

    import { useState } from "react";

    import ngoData from "../data/ngos.json";

    function NGOs() {

    const [search, setSearch] = useState("");

    const filteredNGOs = ngoData.private_ccis.filter((ngo) =>
        (ngo.name || "").toLowerCase().includes(
        search.toLowerCase()
        )
    );

    return (
        <Container
        size="lg"
        py={40}
        style={{
            minHeight: "100vh",
            background:
            "linear-gradient(to bottom right, #eef7f5, #dff3ee)",
            borderRadius: "20px",
        }}
        >

        <Title order={2} mb="lg">
            Telangana NGO Directory
        </Title>

        <TextInput
            placeholder="Search NGO name..."
            mb="xl"
            value={search}
            onChange={(e) =>
            setSearch(e.target.value)
            }
        />

        <Grid>

            {filteredNGOs.map((ngo) => (

            <Grid.Col
                span={6}
                key={ngo.serial_number}
                style={{
                transition: "0.3s",
                }}
            >

                <Card
                padding="lg"
                radius="xl"
                style={{
                    background:
                    "rgba(255, 255, 255, 0.15)",
                    backdropFilter: "blur(12px)",
                    border:
                    "1px solid rgba(255,255,255,0.2)",
                    boxShadow:
                    "0 8px 32px rgba(0,0,0,0.1)",
                    transition: "0.3s",
                }}
                >

                <Title order={4} mb="sm">
                    {ngo.name}
                </Title>

                <Text mb="xs">
                    👧 Girls Capacity:
                    {" "}
                    {ngo.girls}
                </Text>

                <Text mb="xs">
                    👦 Boys Capacity:
                    {" "}
                    {ngo.boys}
                </Text>

                <Text mb="xs">
                    📍 Address:
                    {" "}
                    {ngo.address}
                </Text>

                <Text>
                    📞 Contact:
                    {" "}
                    {ngo.contact}
                </Text>

                </Card>

            </Grid.Col>

            ))}

        </Grid>

        </Container>
    );
    }

    export default NGOs;