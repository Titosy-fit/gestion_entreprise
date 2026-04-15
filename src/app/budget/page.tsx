"use client";

import React, { useState, useEffect } from "react";
import { 
  Card, 
  CardContent, 
  TextField, 
  Button, 
  Typography, 
  Grid, 
  Box 
} from "@mui/material";

export default function BudgetPage() {
  const [mois, setMois] = useState("");
  const [revenus, setRevenus] = useState("");
  const [depenses, setDepenses] = useState("");
  const [budgets, setBudgets] = useState<any[]>([]);

  const fetchBudgets = async () => {
    const res = await fetch("/api/budget");
    const data = await res.json();
    setBudgets(data);
  };

  useEffect(() => {
    fetchBudgets();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/budget", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mois, revenus, depenses }),
    });
    setMois("");
    setRevenus("");
    setDepenses("");
    fetchBudgets();
  };

  return (
    <Box sx={{ p: 4, maxWidth: 1000, mx: "auto" }}>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Gestion des Budgets
      </Typography>

      {/* Formulaire d'ajout */}
      <Card sx={{ mb: 6, p: 3, boxShadow: 3 }}>
        <Typography variant="h6" fontWeight="medium" mb={2}>
          Ajouter un Budget
        </Typography>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={4}>
              <TextField
                label="Mois"
                variant="outlined"
                fullWidth
                value={mois}
                onChange={(e) => setMois(e.target.value)}
                required
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                label="Revenus"
                type="number"
                variant="outlined"
                fullWidth
                value={revenus}
                onChange={(e) => setRevenus(e.target.value)}
                required
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                label="Dépenses"
                type="number"
                variant="outlined"
                fullWidth
                value={depenses}
                onChange={(e) => setDepenses(e.target.value)}
                required
              />
            </Grid>
            <Grid item xs={12}>
              <Button 
                type="submit" 
                variant="contained" 
                color="primary"
                sx={{ mt: 1 }}
              >
                Enregistrer
              </Button>
            </Grid>
          </Grid>
        </form>
      </Card>

      {/* Liste des budgets existants */}
      <Typography variant="h5" fontWeight="bold" mb={2}>
        Budgets existants
      </Typography>
      <Grid container spacing={3}>
        {budgets.map((b) => (
          <Grid item xs={12} md={6} key={b.id}>
            <Card sx={{ p: 2, boxShadow: 2, transition: "0.3s", "&:hover": { boxShadow: 6 } }}>
              <CardContent>
                <Typography variant="h6" fontWeight="medium">{b.mois}</Typography>
                <Typography color="green">Revenus : {b.revenus.toLocaleString()} €</Typography>
                <Typography color="red">Dépenses : {b.depenses.toLocaleString()} €</Typography>
                <Typography fontWeight="bold">
                  Bénéfice : {(b.revenus - b.depenses).toLocaleString()} €
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
