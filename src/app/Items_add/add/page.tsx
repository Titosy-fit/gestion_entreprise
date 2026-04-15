"use client";

import { useState } from "react";
import { TextField, Button, MenuItem, Typography, Box } from "@mui/material";
import { useRouter } from "next/navigation";

export default function AddItemPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    nom: "",
    categorie: "",
    type: "Produit",
    prix: "",
    image: null as File | null, // image devient un fichier
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // gestion fichier
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setForm({ ...form, image: e.target.files[0] });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("nom", form.nom);
    formData.append("categorie", form.categorie);
    formData.append("type", form.type);
    formData.append("prix", form.prix);
    if (form.image) {
      formData.append("image", form.image); // fichier image
    }

    const res = await fetch("/api/items_add", {
      method: "POST",
      body: formData, // on envoie FormData (pas JSON)
    });

    if (res.ok) {
      router.push("/produits"); // retour à la liste
    } else {
      alert("Erreur lors de l’ajout !");
    }
  };

  return (
    <Box sx={{ maxWidth: 500, mx: "auto", mt: 5 }}>
      <Typography variant="h5" gutterBottom>
        Ajouter un produit
      </Typography>
      <form onSubmit={handleSubmit}>
        <TextField
          fullWidth
          margin="normal"
          label="Nom"
          name="nom"
          value={form.nom}
          onChange={handleChange}
          required
        />
        <TextField
          fullWidth
          margin="normal"
          label="Catégorie"
          name="categorie"
          value={form.categorie}
          onChange={handleChange}
          required
        />
        <TextField
          select
          fullWidth
          margin="normal"
          label="Type"
          name="type"
          value={form.type}
          onChange={handleChange}
        >
          <MenuItem value="Produit">Produit</MenuItem>
          <MenuItem value="Service">Service</MenuItem>
        </TextField>
        <TextField
          fullWidth
          margin="normal"
          label="Prix"
          name="prix"
          type="number"
          value={form.prix}
          onChange={handleChange}
          required
        />

        {/* input file */}
        <Button variant="outlined" component="label" fullWidth sx={{ mt: 2 }}>
          Choisir une image
          <input
            type="file"
            hidden
            accept="image/*"
            onChange={handleFileChange}
          />
        </Button>
        {form.image && (
          <Typography variant="body2" sx={{ mt: 1 }}>
            Fichier sélectionné : {form.image.name}
          </Typography>
        )}

        <Button
          type="submit"
          variant="contained"
          color="success"
          sx={{ mt: 3 }}
          fullWidth
        >
          Enregistrer
        </Button>
      </form>
    </Box>
  );
}
