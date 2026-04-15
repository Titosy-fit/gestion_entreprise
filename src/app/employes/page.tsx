"use client";

import React, { useEffect, useState } from "react";
import {
  Box,
  Card,
  Avatar,
  Typography,
  IconButton,
  Button,
  Stack,
  TextField,
  Tooltip,
  Chip,
  LinearProgress,
  Fade,
  Zoom,
  Grow,
  Paper,
  Container,
  InputAdornment,
  Badge,
} from "@mui/material";
import {
  Phone,
  Chat,
  Email,
  Search,
  FilterList,
  TrendingUp,
  TrendingDown,
  Work,
  CalendarToday,
  Group,
  MoreVert,
  Send,
} from "@mui/icons-material";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";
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

const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
`;

type Employee = {
  id: number;
  name: string;
  email: string;
  phone?: string;
  emploi?: string;
  age?: number;
  photo?: string;
  department?: string;
  joinDate?: string;
};

export default function EmployesPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState("all");

  useEffect(() => {
    fetch("/api/employees")
      .then((res) => res.json())
      .then((data) => {
        setEmployees(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Erreur chargement employés:", err);
        setLoading(false);
      });
  }, []);

  const filteredEmployees = employees.filter((emp) =>
    emp.name.toLowerCase().includes(search.toLowerCase())
  );

  // Statistiques avancées
  const totalEmployees = filteredEmployees.length;
  const avgAge = Math.round(
    filteredEmployees.reduce((acc, emp) => acc + (emp.age || 0), 0) / totalEmployees || 0
  );

  const ageGroups = {
    "18-30": 0,
    "31-40": 0,
    "41-50": 0,
    "51+": 0,
  };

  filteredEmployees.forEach((emp) => {
    if (!emp.age) return;
    if (emp.age <= 30) ageGroups["18-30"]++;
    else if (emp.age <= 40) ageGroups["31-40"]++;
    else if (emp.age <= 50) ageGroups["41-50"]++;
    else ageGroups["51+"]++;
  });

  const pieData = Object.entries(ageGroups).map(([name, value]) => ({
    name,
    value,
  }));

  const COLORS = ["#3b82f6", "#2563eb", "#1d4ed8", "#1e40af"];

  const ageData = filteredEmployees.map((emp) => ({
    name: emp.name.split(" ")[0],
    age: emp.age || 0,
    fullName: emp.name,
  }));

  const getDepartmentColor = (dept?: string) => {
    const colors: Record<string, string> = {
      IT: "#3b82f6",
      Marketing: "#10b981",
      Sales: "#f59e0b",
      HR: "#ef4444",
      Finance: "#8b5cf6",
    };
    return colors[dept || "IT"] || "#3b82f6";
  };

  return (
    <Box sx={{ bgcolor: "#0a0e27", minHeight: "100vh", width: "100%", overflow: "auto" }}>
      <Container maxWidth="xl" sx={{ py: 4 }}>
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography
            variant="h4"
            sx={{
              color: "#fff",
              fontWeight: 700,
              mb: 1,
              animation: `${fadeInUp} 0.5s ease-out`,
            }}
          >
            Gestion des employés
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: "#8a9ac0", animation: `${fadeInUp} 0.6s ease-out` }}
          >
            Gérez et consultez tous les employés de l'entreprise
          </Typography>
        </Box>

        {/* Barre de recherche et filtres */}
        <Box sx={{ mb: 4, animation: `${fadeInUp} 0.7s ease-out` }}>
          <Paper
            elevation={0}
            sx={{
              p: 2,
              bgcolor: "#0f1429",
              border: "1px solid #1e2a4a",
              borderRadius: 3,
              display: "flex",
              gap: 2,
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            <TextField
              variant="outlined"
              placeholder="Rechercher un employé..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              sx={{ flex: 1, minWidth: 200 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search sx={{ color: "#3b82f6" }} />
                  </InputAdornment>
                ),
                sx: {
                  bgcolor: "#1a1f3a",
                  color: "#fff",
                  "& .MuiOutlinedInput-notchedOutline": { borderColor: "#1e2a4a" },
                  "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#3b82f6" },
                },
              }}
            />
            <Button
              variant="outlined"
              startIcon={<FilterList />}
              sx={{
                borderColor: "#1e2a4a",
                color: "#8a9ac0",
                "&:hover": { borderColor: "#3b82f6", color: "#3b82f6" },
              }}
            >
              Filtres
            </Button>
          </Paper>
        </Box>

        {/* Cartes de statistiques */}
        <Box
          sx={{
            display: "grid",
            gap: 3,
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            mb: 4,
          }}
        >
          {[
            {
              title: "Total employés",
              value: totalEmployees,
              icon: Group,
              change: "+8%",
              trend: "up",
              color: "#3b82f6",
            },
            {
              title: "Âge moyen",
              value: `${avgAge} ans`,
              icon: CalendarToday,
              change: "-2%",
              trend: "down",
              color: "#10b981",
            },
            {
              title: "Départements",
              value: "5",
              icon: Work,
              change: "+1",
              trend: "up",
              color: "#f59e0b",
            },
            {
              title: "Taux d'activité",
              value: "94%",
              icon: TrendingUp,
              change: "+5%",
              trend: "up",
              color: "#8b5cf6",
            },
          ].map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <Zoom in timeout={idx * 100} key={idx}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    bgcolor: "#0f1429",
                    border: "1px solid #1e2a4a",
                    borderRadius: 3,
                    transition: "all 0.3s",
                    "&:hover": {
                      transform: "translateY(-4px)",
                      borderColor: stat.color,
                    },
                  }}
                >
                  <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
                    <Box
                      sx={{
                        p: 1,
                        borderRadius: 2,
                        bgcolor: `${stat.color}15`,
                      }}
                    >
                      <Icon sx={{ color: stat.color }} />
                    </Box>
                    <Chip
                      label={stat.change}
                      size="small"
                      icon={stat.trend === "up" ? <TrendingUp /> : <TrendingDown />}
                      sx={{
                        bgcolor: stat.trend === "up" ? "#10b98115" : "#ef444415",
                        color: stat.trend === "up" ? "#10b981" : "#ef4444",
                      }}
                    />
                  </Box>
                  <Typography variant="body2" sx={{ color: "#8a9ac0", mb: 1 }}>
                    {stat.title}
                  </Typography>
                  <Typography variant="h4" sx={{ color: "#fff", fontWeight: 700, mb: 1 }}>
                    {stat.value}
                  </Typography>
                  <LinearProgress
                    variant="determinate"
                    value={75}
                    sx={{
                      height: 4,
                      borderRadius: 2,
                      bgcolor: "#1e2a4a",
                      "& .MuiLinearProgress-bar": { bgcolor: stat.color },
                    }}
                  />
                </Paper>
              </Zoom>
            );
          })}
        </Box>

        {/* Graphiques */}
        <Box
          sx={{
            display: "grid",
            gap: 3,
            gridTemplateColumns: { xs: "1fr", lg: "1fr 1fr" },
            mb: 4,
          }}
        >
          {/* Bar Chart */}
          <Paper
            elevation={0}
            sx={{
              p: 3,
              bgcolor: "#0f1429",
              border: "1px solid #1e2a4a",
              borderRadius: 3,
            }}
          >
            <Typography variant="h6" sx={{ color: "#fff", fontWeight: 600, mb: 3 }}>
              Distribution des âges
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={ageData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e2a4a" />
                <XAxis dataKey="name" stroke="#8a9ac0" />
                <YAxis stroke="#8a9ac0" />
                <RechartsTooltip
                  contentStyle={{
                    backgroundColor: "#0f1429",
                    borderColor: "#1e2a4a",
                    borderRadius: 8,
                    color: "#fff",
                  }}
                  labelStyle={{ color: "#fff" }}
                  formatter={(value) => [`${value} ans`, "Âge"]}
                />
                <Bar dataKey="age" fill="#3b82f6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Paper>

          {/* Pie Chart */}
          <Paper
            elevation={0}
            sx={{
              p: 3,
              bgcolor: "#0f1429",
              border: "1px solid #1e2a4a",
              borderRadius: 3,
            }}
          >
            <Typography variant="h6" sx={{ color: "#fff", fontWeight: 600, mb: 3 }}>
              Répartition par âge
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip
                  contentStyle={{
                    backgroundColor: "#0f1429",
                    borderColor: "#1e2a4a",
                    borderRadius: 8,
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <Box sx={{ display: "flex", justifyContent: "center", gap: 2, mt: 2, flexWrap: "wrap" }}>
              {pieData.map((entry, index) => (
                <Chip
                  key={index}
                  label={`${entry.name}: ${entry.value}`}
                  size="small"
                  sx={{ bgcolor: `${COLORS[index]}20`, color: COLORS[index] }}
                />
              ))}
            </Box>
          </Paper>
        </Box>

        {/* Liste des employés */}
        <Typography variant="h5" sx={{ color: "#fff", fontWeight: 600, mb: 3 }}>
          Liste des employés
        </Typography>

        {loading ? (
          <Box sx={{ textAlign: "center", py: 8 }}>
            <LinearProgress sx={{ maxWidth: 400, mx: "auto", bgcolor: "#1e2a4a" }} />
            <Typography sx={{ color: "#8a9ac0", mt: 2 }}>Chargement...</Typography>
          </Box>
        ) : (
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3, justifyContent: "flex-start" }}>
            {filteredEmployees.map((emp, idx) => (
              <Grow in timeout={idx * 100} key={emp.id}>
                <Card
                  sx={{
                    width: 380,
                    bgcolor: "#0f1429",
                    border: "1px solid #1e2a4a",
                    borderRadius: 3,
                    transition: "all 0.3s",
                    "&:hover": {
                      transform: "translateY(-8px)",
                      borderColor: "#3b82f6",
                      boxShadow: "0 8px 24px rgba(59,130,246,0.2)",
                    },
                  }}
                >
                  <Box sx={{ p: 3 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
                      <Avatar
                        src={emp.photo}
                        sx={{
                          width: 64,
                          height: 64,
                          border: "3px solid #3b82f6",
                          bgcolor: "#2563eb",
                        }}
                      >
                        {!emp.photo && emp.name[0]}
                      </Avatar>
                      <Box>
                        <Typography variant="h6" sx={{ color: "#fff", fontWeight: 600 }}>
                          {emp.name}
                        </Typography>
                        <Chip
                          label={emp.emploi || "Employé"}
                          size="small"
                          sx={{
                            bgcolor: `${getDepartmentColor(emp.department)}20`,
                            color: getDepartmentColor(emp.department),
                            mt: 0.5,
                          }}
                        />
                      </Box>
                      <IconButton sx={{ ml: "auto", color: "#8a9ac0" }}>
                        <MoreVert />
                      </IconButton>
                    </Box>

                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body2" sx={{ color: "#8a9ac0", display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                        <Email sx={{ fontSize: 16 }} /> {emp.email}
                      </Typography>
                      {emp.phone && (
                        <Typography variant="body2" sx={{ color: "#8a9ac0", display: "flex", alignItems: "center", gap: 1 }}>
                          <Phone sx={{ fontSize: 16 }} /> {emp.phone}
                        </Typography>
                      )}
                    </Box>

                    <Box sx={{ display: "flex", gap: 1, mt: 2 }}>
                      <Tooltip title={`Appeler ${emp.name}`} arrow>
                        <IconButton
                          href={`tel:${emp.phone}`}
                          sx={{
                            bgcolor: "#1a1f3a",
                            color: "#3b82f6",
                            "&:hover": { bgcolor: "#3b82f6", color: "#fff" },
                          }}
                        >
                          <Phone />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title={`Envoyer un email à ${emp.name}`} arrow>
                        <IconButton
                          href={`mailto:${emp.email}`}
                          sx={{
                            bgcolor: "#1a1f3a",
                            color: "#3b82f6",
                            "&:hover": { bgcolor: "#3b82f6", color: "#fff" },
                          }}
                        >
                          <Email />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title={`Chat avec ${emp.name}`} arrow>
                        <IconButton
                          sx={{
                            bgcolor: "#1a1f3a",
                            color: "#3b82f6",
                            "&:hover": { bgcolor: "#3b82f6", color: "#fff" },
                          }}
                        >
                          <Chat />
                        </IconButton>
                      </Tooltip>
                      <Button
                        variant="contained"
                        size="small"
                        endIcon={<Send />}
                        sx={{
                          ml: "auto",
                          bgcolor: "#3b82f6",
                          "&:hover": { bgcolor: "#2563eb" },
                        }}
                      >
                        Contacter
                      </Button>
                    </Box>
                  </Box>
                </Card>
              </Grow>
            ))}
          </Box>
        )}

        {filteredEmployees.length === 0 && !loading && (
          <Box sx={{ textAlign: "center", py: 8 }}>
            <Typography variant="h6" sx={{ color: "#8a9ac0" }}>
              Aucun employé trouvé
            </Typography>
          </Box>
        )}
      </Container>
    </Box>
  );
}