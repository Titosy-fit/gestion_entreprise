"use client";
import React, { useState } from "react";
import { Box, Button, TextField, Typography, Paper } from "@mui/material";
import { useRouter } from "next/navigation";

export default function AuthPage() {
  const router = useRouter();

  // --- Inscription ---
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [matricule, setMatricule] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, name, matricule }),
    });

    const data = await res.json();
    if (res.ok) {
      alert("Inscription envoyée ✅");
      setEmail("");
      setPassword("");
      setName("");
      setMatricule("");
    } else {
      alert("Erreur : " + data.error);
    }
  };

  // --- Connexion ---
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: loginEmail, password: loginPassword }),
    });

    const data = await res.json();
    if (res.ok) {
      alert("Connexion réussie ✅");
      router.push("/dashboard");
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
      px={2}
    >
      <Box
        display="flex"
        gap={4}
        maxWidth="1000px"
        width="100%"
        justifyContent="center"
      >
        {/* Formulaire Inscription */}
        <Paper
          elevation={6}
          sx={{
            flex: 1,
            padding: 4,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <Typography variant="h4" textAlign="center" gutterBottom>
            Inscription
          </Typography>
          <form onSubmit={handleRegister}>
            <TextField
              label="Nom"
              fullWidth
              margin="normal"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <TextField
              label="Matricule"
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
            <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
              S’inscrire
            </Button>
          </form>
        </Paper>

        {/* Formulaire Connexion */}
        <Paper
          elevation={6}
          sx={{
            flex: 1,
            padding: 4,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <Typography variant="h4" textAlign="center" gutterBottom>
            Connexion
          </Typography>
          <form onSubmit={handleLogin}>
            <TextField
              label="Email"
              type="email"
              fullWidth
              margin="normal"
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              required
            />
            <TextField
              label="Password"
              type="password"
              fullWidth
              margin="normal"
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              required
            />
            <Button
              type="submit"
              variant="contained"
              color="secondary"
              fullWidth
              sx={{ mt: 2 }}
            >
              Se connecter
            </Button>
          </form>
        </Paper>
      </Box>
    </Box>
  );
}
