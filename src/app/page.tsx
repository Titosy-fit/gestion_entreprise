"use client";

import React, { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  MenuItem,
  Link,
  IconButton,
  InputAdornment,
  Alert,
  Fade,
  Slide,
  CircularProgress,
  Divider,
} from "@mui/material";
import {
  Visibility,
  VisibilityOff,
  Email,
  Lock,
  Person,
  Badge,
  Work,
  Phone,
  CalendarToday,
  Wc,
  Favorite,
  ArrowBack,
  Google,
  Apple,
} from "@mui/icons-material";
import { useRouter } from "next/navigation";
import { keyframes } from "@mui/system";

// Animations
const fadeInUp = keyframes`
  from {
    transform: translateY(30px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
`;

const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
`;

const gradientBg = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

export default function AuthPage() {
  const router = useRouter();
  const [showRegister, setShowRegister] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // --- Connexion ---
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });

      const data = await res.json();
      if (res.ok) {
        router.push("/dashboard");
      } else {
        setError(data.error || "Erreur de connexion");
      }
    } catch (err) {
      setError("Erreur réseau. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  // --- Inscription ---
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [matricule, setMatricule] = useState("");
  const [emploi, setEmploi] = useState("");
  const [phone, setPhone] = useState("");
  const [age, setAge] = useState("");
  const [sexe, setSexe] = useState("");
  const [situation, setSituation] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password,
          name,
          matricule,
          emploi,
          phone,
          age,
          sexe,
          situation,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setShowRegister(false);
        // Réinitialiser les champs
        setEmail("");
        setPassword("");
        setName("");
        setMatricule("");
        setEmploi("");
        setPhone("");
        setAge("");
        setSexe("");
        setSituation("");
      } else {
        setError(data.error || "Erreur d'inscription");
      }
    } catch (err) {
      setError("Erreur réseau. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        background: "linear-gradient(135deg, #0a0e27 0%, #1a1f3a 50%, #0f1429 100%)",
        animation: `${gradientBg} 10s ease infinite`,
        backgroundSize: "200% 200%",
      }}
    >
      {/* Background animated shapes */}
      <Box
        sx={{
          position: "absolute",
          width: "100%",
          height: "100%",
          overflow: "hidden",
          zIndex: 0,
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: "-20%",
            right: "-10%",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(59,130,246,0.1) 0%, rgba(59,130,246,0) 70%)",
            animation: `${float} 8s ease-in-out infinite`,
          }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: "-20%",
            left: "-10%",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(139,92,246,0.1) 0%, rgba(139,92,246,0) 70%)",
            animation: `${float} 6s ease-in-out infinite reverse`,
          }}
        />
      </Box>

      <Box
        sx={{
          maxWidth: showRegister ? 550 : 450,
          width: "100%",
          mx: 2,
          zIndex: 1,
          animation: `${fadeInUp} 0.6s ease-out`,
        }}
      >
        <Fade in timeout={500}>
          <Paper
            elevation={24}
            sx={{
              p: { xs: 3, sm: 4 },
              borderRadius: 4,
              background: "rgba(15, 20, 41, 0.95)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(59, 130, 246, 0.2)",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
            }}
          >
            {/* Logo */}
            <Box sx={{ textAlign: "center", mb: 3 }}>
              <Box
                sx={{
                  width: 60,
                  height: 60,
                  margin: "0 auto",
                  background: "linear-gradient(135deg, #3b82f6 0%, #1e3a8a 100%)",
                  borderRadius: 2,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mb: 2,
                  animation: `${float} 3s ease-in-out infinite`,
                }}
              >
                <Typography variant="h4" sx={{ color: "white", fontWeight: "bold" }}>
                  E
                </Typography>
              </Box>
              <Typography
                variant="h5"
                sx={{
                  color: "#fff",
                  fontWeight: 700,
                  background: "linear-gradient(135deg, #fff 0%, #3b82f6 100%)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {showRegister ? "Créer un compte" : "Bienvenue"}
              </Typography>
              <Typography variant="body2" sx={{ color: "#8a9ac0", mt: 1 }}>
                {showRegister
                  ? "Rejoignez notre plateforme dès maintenant"
                  : "Connectez-vous pour accéder à votre espace"}
              </Typography>
            </Box>

            {error && (
              <Fade in>
                <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
                  {error}
                </Alert>
              </Fade>
            )}

            {showRegister ? (
              <form onSubmit={handleRegister}>
                <Box sx={{ maxHeight: "60vh", overflowY: "auto", px: 0.5 }}>
                  <TextField
                    label="Nom complet"
                    fullWidth
                    margin="normal"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Person sx={{ color: "#3b82f6" }} />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        bgcolor: "#1a1f3a",
                        "& fieldset": { borderColor: "#1e2a4a" },
                        "&:hover fieldset": { borderColor: "#3b82f6" },
                      },
                      "& .MuiInputLabel-root": { color: "#8a9ac0" },
                      "& .MuiInputBase-input": { color: "#fff" },
                    }}
                  />
                  <TextField
                    label="Matricule"
                    fullWidth
                    margin="normal"
                    value={matricule}
                    onChange={(e) => setMatricule(e.target.value)}
                    required
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Badge sx={{ color: "#3b82f6" }} />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        bgcolor: "#1a1f3a",
                        "& fieldset": { borderColor: "#1e2a4a" },
                        "&:hover fieldset": { borderColor: "#3b82f6" },
                      },
                      "& .MuiInputLabel-root": { color: "#8a9ac0" },
                      "& .MuiInputBase-input": { color: "#fff" },
                    }}
                  />
                  <TextField
                    label="Email"
                    type="email"
                    fullWidth
                    margin="normal"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Email sx={{ color: "#3b82f6" }} />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        bgcolor: "#1a1f3a",
                        "& fieldset": { borderColor: "#1e2a4a" },
                        "&:hover fieldset": { borderColor: "#3b82f6" },
                      },
                      "& .MuiInputLabel-root": { color: "#8a9ac0" },
                      "& .MuiInputBase-input": { color: "#fff" },
                    }}
                  />
                  <TextField
                    label="Mot de passe"
                    type={showPassword ? "text" : "password"}
                    fullWidth
                    margin="normal"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Lock sx={{ color: "#3b82f6" }} />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton onClick={() => setShowPassword(!showPassword)}>
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        bgcolor: "#1a1f3a",
                        "& fieldset": { borderColor: "#1e2a4a" },
                        "&:hover fieldset": { borderColor: "#3b82f6" },
                      },
                      "& .MuiInputLabel-root": { color: "#8a9ac0" },
                      "& .MuiInputBase-input": { color: "#fff" },
                    }}
                  />
                  <TextField
                    label="Emploi"
                    fullWidth
                    margin="normal"
                    value={emploi}
                    onChange={(e) => setEmploi(e.target.value)}
                    required
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Work sx={{ color: "#3b82f6" }} />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        bgcolor: "#1a1f3a",
                        "& fieldset": { borderColor: "#1e2a4a" },
                        "&:hover fieldset": { borderColor: "#3b82f6" },
                      },
                      "& .MuiInputLabel-root": { color: "#8a9ac0" },
                      "& .MuiInputBase-input": { color: "#fff" },
                    }}
                  />
                  <TextField
                    label="Téléphone"
                    type="tel"
                    fullWidth
                    margin="normal"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Phone sx={{ color: "#3b82f6" }} />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        bgcolor: "#1a1f3a",
                        "& fieldset": { borderColor: "#1e2a4a" },
                        "&:hover fieldset": { borderColor: "#3b82f6" },
                      },
                      "& .MuiInputLabel-root": { color: "#8a9ac0" },
                      "& .MuiInputBase-input": { color: "#fff" },
                    }}
                  />
                  <TextField
                    label="Âge"
                    type="number"
                    fullWidth
                    margin="normal"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    required
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <CalendarToday sx={{ color: "#3b82f6" }} />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        bgcolor: "#1a1f3a",
                        "& fieldset": { borderColor: "#1e2a4a" },
                        "&:hover fieldset": { borderColor: "#3b82f6" },
                      },
                      "& .MuiInputLabel-root": { color: "#8a9ac0" },
                      "& .MuiInputBase-input": { color: "#fff" },
                    }}
                  />
                  <TextField
                    select
                    label="Sexe"
                    fullWidth
                    margin="normal"
                    value={sexe}
                    onChange={(e) => setSexe(e.target.value)}
                    required
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Wc sx={{ color: "#3b82f6" }} />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        bgcolor: "#1a1f3a",
                        "& fieldset": { borderColor: "#1e2a4a" },
                        "&:hover fieldset": { borderColor: "#3b82f6" },
                      },
                      "& .MuiInputLabel-root": { color: "#8a9ac0" },
                      "& .MuiInputBase-input": { color: "#fff" },
                    }}
                  >
                    <MenuItem value="Homme">Homme</MenuItem>
                    <MenuItem value="Femme">Femme</MenuItem>
                    <MenuItem value="Autre">Autre</MenuItem>
                  </TextField>
                  <TextField
                    select
                    label="Situation maritale"
                    fullWidth
                    margin="normal"
                    value={situation}
                    onChange={(e) => setSituation(e.target.value)}
                    required
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Favorite sx={{ color: "#3b82f6" }} />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        bgcolor: "#1a1f3a",
                        "& fieldset": { borderColor: "#1e2a4a" },
                        "&:hover fieldset": { borderColor: "#3b82f6" },
                      },
                      "& .MuiInputLabel-root": { color: "#8a9ac0" },
                      "& .MuiInputBase-input": { color: "#fff" },
                    }}
                  >
                    <MenuItem value="Célibataire">Célibataire</MenuItem>
                    <MenuItem value="Marié(e)">Marié(e)</MenuItem>
                    <MenuItem value="Divorcé(e)">Divorcé(e)</MenuItem>
                    <MenuItem value="Veuf/Veuve">Veuf/Veuve</MenuItem>
                  </TextField>
                </Box>

                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  disabled={loading}
                  sx={{
                    mt: 3,
                    py: 1.5,
                    background: "linear-gradient(135deg, #3b82f6 0%, #1e3a8a 100%)",
                    "&:hover": {
                      background: "linear-gradient(135deg, #2563eb 0%, #1e40af 100%)",
                      transform: "translateY(-2px)",
                    },
                    transition: "all 0.3s",
                  }}
                >
                  {loading ? <CircularProgress size={24} color="inherit" /> : "S'inscrire"}
                </Button>
              </form>
            ) : (
              <form onSubmit={handleLogin}>
                <TextField
                  label="Email"
                  type="email"
                  fullWidth
                  margin="normal"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Email sx={{ color: "#3b82f6" }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      bgcolor: "#1a1f3a",
                      "& fieldset": { borderColor: "#1e2a4a" },
                      "&:hover fieldset": { borderColor: "#3b82f6" },
                    },
                    "& .MuiInputLabel-root": { color: "#8a9ac0" },
                    "& .MuiInputBase-input": { color: "#fff" },
                  }}
                />
                <TextField
                  label="Mot de passe"
                  type={showPassword ? "text" : "password"}
                  fullWidth
                  margin="normal"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Lock sx={{ color: "#3b82f6" }} />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={() => setShowPassword(!showPassword)}>
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      bgcolor: "#1a1f3a",
                      "& fieldset": { borderColor: "#1e2a4a" },
                      "&:hover fieldset": { borderColor: "#3b82f6" },
                    },
                    "& .MuiInputLabel-root": { color: "#8a9ac0" },
                    "& .MuiInputBase-input": { color: "#fff" },
                  }}
                />

                <Box sx={{ textAlign: "right", mt: 1 }}>
                  <Link
                    href="#"
                    sx={{
                      color: "#3b82f6",
                      textDecoration: "none",
                      "&:hover": { textDecoration: "underline" },
                    }}
                  >
                    Mot de passe oublié ?
                  </Link>
                </Box>

                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  disabled={loading}
                  sx={{
                    mt: 3,
                    py: 1.5,
                    background: "linear-gradient(135deg, #3b82f6 0%, #1e3a8a 100%)",
                    "&:hover": {
                      background: "linear-gradient(135deg, #2563eb 0%, #1e40af 100%)",
                      transform: "translateY(-2px)",
                    },
                    transition: "all 0.3s",
                  }}
                >
                  {loading ? <CircularProgress size={24} color="inherit" /> : "Se connecter"}
                </Button>

                <Divider sx={{ my: 3, borderColor: "#1e2a4a" }}>
                  <Typography variant="caption" sx={{ color: "#8a9ac0" }}>
                    Ou continuer avec
                  </Typography>
                </Divider>

                <Box sx={{ display: "flex", gap: 2 }}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<Google />}
                    sx={{
                      borderColor: "#1e2a4a",
                      color: "#fff",
                      "&:hover": { borderColor: "#3b82f6", bgcolor: "rgba(59,130,246,0.1)" },
                    }}
                  >
                    Google
                  </Button>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<Apple />}
                    sx={{
                      borderColor: "#1e2a4a",
                      color: "#fff",
                      "&:hover": { borderColor: "#3b82f6", bgcolor: "rgba(59,130,246,0.1)" },
                    }}
                  >
                    Apple
                  </Button>
                </Box>
              </form>
            )}

            <Box textAlign="center" mt={3}>
              <Link
                component="button"
                onClick={() => {
                  setShowRegister(!showRegister);
                  setError("");
                }}
                sx={{
                  color: "#3b82f6",
                  textDecoration: "none",
                  "&:hover": { textDecoration: "underline" },
                }}
              >
                {showRegister
                  ? "Déjà un compte ? Connectez-vous"
                  : "Pas encore de compte ? Inscrivez-vous"}
              </Link>
            </Box>
          </Paper>
        </Fade>
      </Box>
    </Box>
  );
}