"use client";  
import React, { useState } from "react";
import { Box, Button, TextField, Typography, Paper } from "@mui/material";

export default function HomePage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [matricule, setMatricule] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, name, matricule }),
    });

    const data = await res.json();
    console.log("Réponse serveur:", data);

    if (res.ok) {
      alert("Inscription envoyée au RH ✅");
      // vider le formulaire
      setEmail("");
      setPassword("");
      setName("");
      setMatricule("");
    } else {
      alert("Erreur : " + data.error);
    }
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      bgcolor="#f0f2f5"
    >
      <Paper elevation={6} sx={{ padding: 4, width: 400 }}>
        <Typography variant="h4" component="h1" gutterBottom textAlign="center">
          Inscription
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            label="Nom"
            type="text"
            fullWidth
            margin="normal"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <TextField
            label="Matricule"
            type="text"
            fullWidth
            margin="normal"
            value={matricule}
            onChange={(e) => setMatricule(e.target.value)}
            required
          />
          <TextField
            label="Email"
            type="email"
            fullWidth
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <TextField
            label="Password"
            type="password"
            fullWidth
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            sx={{ mt: 2 }}
          >
            S’inscrire
          </Button>
        </form>
      </Paper>
    </Box>
  );
}
