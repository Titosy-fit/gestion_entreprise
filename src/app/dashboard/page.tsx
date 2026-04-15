"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemButton,
  Card,
  CardContent,
  Divider,
  TextField,
  Button,
  Box,
  Container,
  LinearProgress,
  Chip,
  Avatar,
  Badge,
  Fade,
  Zoom,
  Grow,
  Slide,
} from "@mui/material";
import {
  Home,
  People,
  Inventory,
  BarChart as BarChartIcon,
  Assignment,
  Description,
  Settings,
  Notifications,
  AccountCircle,
  Menu as MenuIcon,
  Brightness4,
  Brightness7,
  Chat,
  TrendingUp,
  TrendingDown,
  AttachMoney,
  Work,
  Group,
  Analytics,
} from "@mui/icons-material";
import {
  ResponsiveContainer,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  Bar,
  AreaChart,
  Area,
} from "recharts";
import { keyframes } from "@mui/system";

// Animations personnalisées
const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
`;

const slideIn = keyframes`
  from { transform: translateX(-20px); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
`;

const fadeInUp = keyframes`
  from { transform: translateY(30px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
`;

export default function Dashboard() {
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [totalUsers, setTotalUsers] = useState<number | null>(null);
  const [projectsActifs, setProjectsActifs] = useState<number>(0);
  const [darkMode, setDarkMode] = useState(true); // Dark mode par défaut
  const [aiOpen, setAiOpen] = useState(false);
  const [aiQuestion, setAiQuestion] = useState("");
  const [loadingAI, setLoadingAI] = useState(false);
  const [aiAnswer, setAiAnswer] = useState("");
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const askAI = async () => {
    if (!aiQuestion.trim()) return;
    setLoadingAI(true);
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: aiQuestion }),
      });
      const data = await res.json();
      setAiAnswer(data.answer ?? "Pas de réponse.");
    } catch (err) {
      console.error("Erreur IA:", err);
      setAiAnswer("Erreur serveur.");
    } finally {
      setLoadingAI(false);
    }
  };

  const data = [
    { name: "Janvier", revenus: 40000, dépenses: 24000, profit: 16000 },
    { name: "Février", revenus: 30000, dépenses: 13980, profit: 16020 },
    { name: "Mars", revenus: 20000, dépenses: 9800, profit: 10200 },
    { name: "Avril", revenus: 27800, dépenses: 3908, profit: 23892 },
    { name: "Mai", revenus: 35000, dépenses: 12000, profit: 23000 },
    { name: "Juin", revenus: 42000, dépenses: 15000, profit: 27000 },
  ];

  const statsCards = [
    {
      title: "Employés",
      value: totalUsers ?? "--",
      change: "+12%",
      trend: "up",
      color: "#3b82f6",
      icon: Group,
      progress: 78,
    },
    {
      title: "Projets actifs",
      value: projectsActifs,
      change: "+3",
      trend: "up",
      color: "#2563eb",
      icon: Work,
      progress: 65,
    },
    {
      title: "Budget dépensé",
      value: "10 500 €",
      change: "-5%",
      trend: "down",
      color: "#1d4ed8",
      icon: AttachMoney,
      progress: 42,
    },
    {
      title: "Chiffre d'affaires",
      value: "200 000 €",
      change: "+18%",
      trend: "up",
      color: "#1e40af",
      icon: TrendingUp,
      progress: 89,
    },
  ];

  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await fetch("/api/users/count");
        const data = await res.json();
        setTotalUsers(data.total);
      } catch (error) {
        console.error("Erreur fetch users:", error);
        setTotalUsers(142); // Fallback
      }
    }
    fetchUsers();
  }, []);

  useEffect(() => {
    async function fetchProjects() {
      try {
        const res = await fetch("/api/projects");
        const data = await res.json();
        const actifs = data.filter((p: any) => p.statut === "EN_COURS");
        setProjectsActifs(actifs.length);
      } catch (error) {
        console.error("Erreur fetch projects:", error);
        setProjectsActifs(8); // Fallback
      }
    }
    fetchProjects();
  }, []);

  const menuItems = [
    { text: "Tableau de bord", icon: <Home />, path: "/dashboard" },
    { text: "Employés", icon: <People />, path: "/employes" },
    { text: "Produits / Services", icon: <Inventory />, path: "/produits" },
    { text: "Budget & Finances", icon: <BarChartIcon />, path: "/budget-finances" },
    { text: "Projets & Tâches", icon: <Assignment />, path: "/projets" },
    { text: "Rapports", icon: <Description />, path: "/rapports" },
    { text: "Paramètres", icon: <Settings />, path: "/parametres" },
  ];

  return (
    <Box sx={{ display: "flex", height: "100vh", bgcolor: darkMode ? "#0a0e27" : "#f0f2f5", overflow: "hidden" }}>
      {/* Drawer avec animation */}
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            width: 280,
            bgcolor: darkMode ? "#0f1429" : "#ffffff",
            borderRight: darkMode ? "1px solid #1e2a4a" : "1px solid #e0e7ff",
            backgroundImage: darkMode ? "linear-gradient(180deg, #0f1429 0%, #0a0e27 100%)" : "none",
          },
        }}
      >
        <Box sx={{ p: 3, display: "flex", alignItems: "center", gap: 1.5 }}>
          <Box
            sx={{
              width: 40,
              height: 40,
              background: "linear-gradient(135deg, #3b82f6 0%, #1e3a8a 100%)",
              borderRadius: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              animation: `${pulse} 2s ease-in-out infinite`,
            }}
          >
            <Typography sx={{ color: "white", fontWeight: "bold", fontSize: 20 }}>E</Typography>
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 700, color: darkMode ? "#fff" : "#1e3a8a" }}>
            gestion HR
          </Typography>
        </Box>
        <Divider sx={{ bgcolor: darkMode ? "#1e2a4a" : "#e0e7ff" }} />
        <List sx={{ px: 1.5, mt: 2 }}>
          {menuItems.map((item, idx) => (
            <Grow in timeout={idx * 100} key={idx}>
              <ListItem disablePadding>
                <ListItemButton
                  onClick={() => {
                    router.push(item.path);
                    setDrawerOpen(false);
                  }}
                  sx={{
                    borderRadius: 2,
                    mb: 0.5,
                    transition: "all 0.2s",
                    "&:hover": {
                      bgcolor: darkMode ? "#1e2a4a" : "#dbeafe",
                      transform: "translateX(8px)",
                    },
                  }}
                >
                  <ListItemIcon sx={{ color: "#3b82f6", minWidth: 40 }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={item.text}
                    primaryTypographyProps={{ fontSize: 14, fontWeight: 500 }}
                  />
                </ListItemButton>
              </ListItem>
            </Grow>
          ))}
        </List>
        <Divider sx={{ bgcolor: darkMode ? "#1e2a4a" : "#e0e7ff", mt: "auto" }} />
        <Box sx={{ p: 2, textAlign: "center" }}>
          <Typography variant="caption" sx={{ color: darkMode ? "#4a5a8a" : "#6b7280" }}>
            © 2025 EntrepriseX
          </Typography>
        </Box>
      </Drawer>

      {/* Contenu principal */}
      <Box sx={{ flex: 1, display: "flex", flexDirection: "column", overflow: "auto" }}>
        {/* Header avec animation */}
        <AppBar
          position="sticky"
          elevation={0}
          sx={{
            bgcolor: darkMode ? "#0f1429" : "#ffffff",
            color: darkMode ? "#fff" : "#1e3a8a",
            borderBottom: darkMode ? "1px solid #1e2a4a" : "1px solid #e0e7ff",
            backdropFilter: "blur(10px)",
          }}
        >
          <Toolbar sx={{ justifyContent: "space-between", px: { xs: 2, md: 3 } }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <IconButton
                onClick={() => setDrawerOpen(true)}
                edge="start"
                sx={{
                  transition: "transform 0.2s",
                  "&:hover": { transform: "scale(1.1)" },
                  "&:active": { transform: "scale(0.9)" },
                }}
              >
                <MenuIcon />
              </IconButton>
              <Slide in direction="down" timeout={500}>
                <Typography variant="h6" sx={{ fontWeight: 600, display: { xs: "none", sm: "block" } }}>
                  Tableau de bord
                </Typography>
              </Slide>
            </Box>

            <Box sx={{ display: "flex", gap: 1 }}>
              <IconButton
                onClick={() => setDarkMode(!darkMode)}
                sx={{
                  transition: "transform 0.2s",
                  "&:hover": { transform: "scale(1.1)" },
                  "&:active": { transform: "scale(0.9)" },
                }}
              >
                {darkMode ? <Brightness7 /> : <Brightness4 />}
              </IconButton>
              <IconButton
                sx={{
                  transition: "transform 0.2s",
                  "&:hover": { transform: "scale(1.1)" },
                  "&:active": { transform: "scale(0.9)" },
                }}
              >
                <Badge badgeContent={3} color="error">
                  <Notifications />
                </Badge>
              </IconButton>
              <IconButton
                sx={{
                  transition: "transform 0.2s",
                  "&:hover": { transform: "scale(1.1)" },
                  "&:active": { transform: "scale(0.9)" },
                }}
              >
                <Avatar sx={{ width: 32, height: 32, bgcolor: "#3b82f6" }}>
                  <AccountCircle />
                </Avatar>
              </IconButton>
            </Box>
          </Toolbar>
        </AppBar>

        <Container maxWidth="xl" sx={{ py: 4, px: { xs: 2, md: 3 } }}>
          {/* Dashboard Cards avec animations */}
          <Box sx={{ display: "grid", gap: 3, gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", mb: 4 }}>
            {statsCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <Zoom in timeout={idx * 100} key={idx}>
                  <Card
                    onMouseEnter={() => setHoveredCard(idx)}
                    onMouseLeave={() => setHoveredCard(null)}
                    sx={{
                      borderRadius: 3,
                      bgcolor: darkMode ? "#0f1429" : "#ffffff",
                      border: darkMode ? "1px solid #1e2a4a" : "1px solid #e0e7ff",
                      transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                      cursor: "pointer",
                      position: "relative",
                      overflow: "hidden",
                      transform: hoveredCard === idx ? "translateY(-8px)" : "translateY(0)",
                      "&::before": {
                        content: '""',
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        height: "3px",
                        background: `linear-gradient(90deg, ${card.color} 0%, ${card.color}88 100%)`,
                        transform: hoveredCard === idx ? "scaleX(1)" : "scaleX(0)",
                        transition: "transform 0.3s",
                      },
                    }}
                  >
                    <CardContent>
                      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
                        <Box
                          sx={{
                            p: 1.5,
                            borderRadius: 2,
                            bgcolor: `${card.color}15`,
                            display: "inline-flex",
                            transition: "transform 0.3s",
                            transform: hoveredCard === idx ? "rotate(360deg)" : "rotate(0deg)",
                          }}
                        >
                          <Icon sx={{ color: card.color }} />
                        </Box>
                        <Chip
                          label={card.change}
                          size="small"
                          icon={card.trend === "up" ? <TrendingUp sx={{ fontSize: 14 }} /> : <TrendingDown sx={{ fontSize: 14 }} />}
                          sx={{
                            bgcolor: card.trend === "up" ? "#10b98115" : "#ef444415",
                            color: card.trend === "up" ? "#10b981" : "#ef4444",
                            fontWeight: 500,
                          }}
                        />
                      </Box>
                      <Typography variant="body2" sx={{ color: darkMode ? "#8a9ac0" : "#6b7280", mb: 1 }}>
                        {card.title}
                      </Typography>
                      <Typography variant="h4" sx={{ fontWeight: 700, mb: 2, color: darkMode ? "#fff" : "#1e3a8a" }}>
                        {card.value}
                      </Typography>
                      <LinearProgress
                        variant="determinate"
                        value={card.progress}
                        sx={{
                          height: 6,
                          borderRadius: 3,
                          bgcolor: darkMode ? "#1e2a4a" : "#e0e7ff",
                          "& .MuiLinearProgress-bar": {
                            bgcolor: card.color,
                            borderRadius: 3,
                          },
                        }}
                      />
                      <Typography variant="caption" sx={{ color: darkMode ? "#6a7a9a" : "#9ca3af", mt: 1, display: "block" }}>
                        Objectif: {card.progress}%
                      </Typography>
                    </CardContent>
                  </Card>
                </Zoom>
              );
            })}
          </Box>

          {/* Charts */}
          <Box sx={{ display: "grid", gap: 3, gridTemplateColumns: { xs: "1fr", lg: "1fr 1fr" }, mb: 4 }}>
            {/* Bar Chart */}
            <Box sx={{ animation: `${fadeInUp} 0.5s ease-out` }}>
              <Card sx={{ borderRadius: 3, bgcolor: darkMode ? "#0f1429" : "#ffffff", border: darkMode ? "1px solid #1e2a4a" : "1px solid #e0e7ff" }}>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 3, fontWeight: 600, color: darkMode ? "#fff" : "#1e3a8a" }}>
                    Revenus vs Dépenses
                  </Typography>
                  <ResponsiveContainer width="100%" height={320}>
                    <BarChart data={data}>
                      <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? "#1e2a4a" : "#e0e7ff"} />
                      <XAxis dataKey="name" stroke={darkMode ? "#8a9ac0" : "#6b7280"} />
                      <YAxis stroke={darkMode ? "#8a9ac0" : "#6b7280"} />
                      <Tooltip
                        contentStyle={{
                          background: darkMode ? "#0f1429" : "#ffffff",
                          borderColor: darkMode ? "#1e2a4a" : "#e0e7ff",
                          borderRadius: 8,
                          color: darkMode ? "#fff" : "#1e3a8a",
                        }}
                      />
                      <Legend />
                      <Bar dataKey="dépenses" name="Dépenses" fill="#ef4444" radius={[6, 6, 0, 0]} />
                      <Bar dataKey="revenus" name="Revenus" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </Box>

            {/* Area Chart */}
            <Box sx={{ animation: `${fadeInUp} 0.6s ease-out` }}>
              <Card sx={{ borderRadius: 3, bgcolor: darkMode ? "#0f1429" : "#ffffff", border: darkMode ? "1px solid #1e2a4a" : "1px solid #e0e7ff" }}>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 3, fontWeight: 600, color: darkMode ? "#fff" : "#1e3a8a" }}>
                    Évolution du Profit
                  </Typography>
                  <ResponsiveContainer width="100%" height={320}>
                    <AreaChart data={data}>
                      <defs>
                        <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? "#1e2a4a" : "#e0e7ff"} />
                      <XAxis dataKey="name" stroke={darkMode ? "#8a9ac0" : "#6b7280"} />
                      <YAxis stroke={darkMode ? "#8a9ac0" : "#6b7280"} />
                      <Tooltip
                        contentStyle={{
                          background: darkMode ? "#0f1429" : "#ffffff",
                          borderColor: darkMode ? "#1e2a4a" : "#e0e7ff",
                          borderRadius: 8,
                        }}
                      />
                      <Area type="monotone" dataKey="profit" name="Profit" stroke="#3b82f6" strokeWidth={3} fill="url(#colorProfit)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </Box>
          </Box>

          {/* Performance Card */}
          <Box sx={{ animation: `${fadeInUp} 0.7s ease-out` }}>
            <Card sx={{
              borderRadius: 3,
              bgcolor: darkMode ? "#0f1429" : "#ffffff",
              border: darkMode ? "1px solid #1e2a4a" : "1px solid #e0e7ff",
              background: darkMode ? "linear-gradient(135deg, #0f1429 0%, #0a0e27 100%)" : "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
            }}>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 2 }}>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, color: darkMode ? "#fff" : "#1e3a8a" }}>
                      Performance globale
                    </Typography>
                    <Typography variant="body2" sx={{ color: darkMode ? "#8a9ac0" : "#6b7280" }}>
                      +23% comparé au mois dernier
                    </Typography>
                  </Box>
                  <Box sx={{ animation: `${pulse} 2s ease-in-out infinite` }}>
                    <Analytics sx={{ fontSize: 48, color: "#3b82f6" }} />
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Box>
        </Container>
      </Box>

      {/* Assistant IA avec animations */}
      <Fade in={aiOpen} timeout={300}>
        <Box
          onClick={() => setAiOpen(false)}
          sx={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.5)",
            backdropFilter: "blur(4px)",
            zIndex: 999,
          }}
        />
      </Fade>

      <Box
        onClick={(e) => e.stopPropagation()}
        sx={{
          position: "fixed",
          bottom: aiOpen ? "50%" : 24,
          right: aiOpen ? "50%" : 24,
          transform: aiOpen ? "translate(50%, 50%)" : "none",
          width: aiOpen ? 420 : 56,
          height: aiOpen ? 540 : 56,
          borderRadius: aiOpen ? 3 : 28,
          background: darkMode ? "#0f1429" : "#ffffff",
          color: darkMode ? "#fff" : "#000",
          display: "flex",
          flexDirection: "column",
          boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
          cursor: "pointer",
          zIndex: 1000,
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          overflow: "hidden",
          border: darkMode ? "1px solid #1e2a4a" : "1px solid #e0e7ff",
        }}
      >
        {!aiOpen ? (
          <Box
            onClick={() => setAiOpen(true)}
            sx={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: "#3b82f6",
              transition: "all 0.2s",
              "&:hover": { bgcolor: "#2563eb", transform: "scale(1.05)" },
            }}
          >
            <Chat sx={{ color: "white", fontSize: 28 }} />
          </Box>
        ) : (
          <Grow in timeout={300}>
            <Box sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
              <Box sx={{ p: 2, bgcolor: "#3b82f6", color: "white" }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Assistant IA
                </Typography>
              </Box>
              <Box sx={{ flex: 1, display: "flex", flexDirection: "column", p: 2 }}>
                <TextField
                  fullWidth
                  placeholder="Pose ta question..."
                  value={aiQuestion}
                  onChange={(e) => setAiQuestion(e.target.value)}
                  multiline
                  rows={3}
                  sx={{ mb: 2 }}
                  disabled={loadingAI}
                />
                <Button
                  variant="contained"
                  fullWidth
                  onClick={askAI}
                  disabled={loadingAI || !aiQuestion.trim()}
                  sx={{ mb: 2, bgcolor: "#3b82f6", "&:hover": { bgcolor: "#2563eb" } }}
                >
                  {loadingAI ? "Envoi en cours..." : "Envoyer"}
                </Button>
                {loadingAI && <LinearProgress sx={{ mb: 2, bgcolor: "#1e2a4a" }} />}
                {aiAnswer && (
                  <Box
                    sx={{
                      p: 2,
                      bgcolor: darkMode ? "#1a1f3a" : "#f3f4f6",
                      borderRadius: 2,
                      maxHeight: 200,
                      overflow: "auto",
                    }}
                  >
                    <Typography variant="body2">{aiAnswer}</Typography>
                  </Box>
                )}
              </Box>
            </Box>
          </Grow>
        )}
      </Box>
    </Box>
  );
}