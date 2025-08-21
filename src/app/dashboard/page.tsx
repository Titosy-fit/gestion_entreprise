"use client";
import React from "react";
import { Box, Typography, AppBar, Toolbar, Button, Paper } from "@mui/material";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();

  const handleLogout = () => {
    // Ici tu peux ajouter la logique pour supprimer le token/session
    alert("Déconnexion réussie ✅");
    router.push("/"); // retour à la page d'accueil (auth)
  };

  return (
    <Box sx={{ flexGrow: 1, bgcolor: "#f5f6fa", minHeight: "100vh" }}>
      {/* Header */}
      <AppBar position="static" color="primary">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Tableau de Bord
          </Typography>
          <Button color="inherit" onClick={handleLogout}>
            Déconnexion
          </Button>
        </Toolbar>
      </AppBar>

      {/* Contenu principal */}
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        mt={6}
        px={2}
      >
        <Paper
          elevation={4}
          sx={{
            p: 4,
            maxWidth: 600,
            width: "100%",
            textAlign: "center",
            borderRadius: 3,
          }}
        >
          <Typography variant="h4" gutterBottom color="primary">
            Bienvenue 🎉
          </Typography>
          <Typography variant="body1" sx={{ mb: 3 }}>
            Vous êtes connecté avec succès à votre tableau de bord.
          </Typography>

          <Button
            variant="contained"
            color="secondary"
            size="large"
            onClick={handleLogout}
          >
            Déconnexion
          </Button>
        </Paper>
      </Box>
    </Box>
  );
}
