"use client";

import React from "react";
import Link from "next/link";
import {
  Card,
  CardContent,
} from "@mui/material"; // ✅ Utilisation directe de MUI
import {
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

// Types pour les données
type PieData = { name: string; value: number };
type LineData = { month: string; revenus: number; depenses: number };
type TransactionRecente = { date: string; description: string; montant: string };
type Transaction = { date: string; description: string; categorie: string };

// Données statiques
const pieData: PieData[] = [
  { name: "Revenus", value: 80000 },
  { name: "Dépenses", value: 45000 },
];
const COLORS: string[] = ["#4CAF50", "#F44336"];
const lineData: LineData[] = [
  { month: "Jan", revenus: 11000, depenses: 6000 },
  { month: "Feb", revenus: 9500, depenses: 6200 },
  { month: "Mar", revenus: 12000, depenses: 7000 },
  { month: "Apr", revenus: 19000, depenses: 6800 },
];
const transactionsRecentes: TransactionRecente[] = [
  { date: "01/08/2025", description: "Facture Client A", montant: "5 000 €" },
  { date: "03/09/2025", description: "Achat Fournisseur X", montant: "2 000 €" },
];
const transactions: Transaction[] = [
  { date: "01/08/2025", description: "Facture Client A", categorie: "Vente" },
  { date: "03/08/2025", description: "Achat Fournisseur X", categorie: "Matériel" },
];

export default function Dashboard(): JSX.Element {
  return (
    <div className="p-8 space-y-6">
      <h1 className="text-2xl font-black text-center">Dashboard Budget & Finance</h1>
      <div className="flex justify-between items-center">
        <Link href="/budget">
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg shadow-md flex items-center gap-2">
            ➕ Ajouter
          </button>
        </Link>
      </div>
      {/* Statistiques principales */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card><CardContent><p>Revenus Totals</p><h2 className="text-xl font-bold">80 000 €</h2></CardContent></Card>
        <Card><CardContent><p>Dépenses Totales</p><h2 className="text-xl font-bold">45 000 €</h2></CardContent></Card>
        <Card><CardContent><p>Bénéfice Net</p><h2 className="text-xl font-bold">35 000 €</h2></CardContent></Card>
        <Card><CardContent><p>Budget Total</p><h2 className="text-xl font-bold">50 000 €</h2></CardContent></Card>
      </div>

      {/* Graphiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardContent>
            <h3 className="font-semibold mb-4">Revenus vs Dépenses</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={pieData} dataKey="value" outerRadius={80} label>
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <h3 className="font-semibold mb-4">Évolution Mensuelle</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={lineData}>
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="revenus" stroke="#4CAF50" strokeWidth={2} />
                <Line type="monotone" dataKey="depenses" stroke="#F44336" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Tableaux */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardContent>
            <h3 className="font-semibold mb-4">Transactions Récentes</h3>
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left border-b">
                  <th>Date</th><th>Description</th><th>Montant</th>
                </tr>
              </thead>
              <tbody>
                {transactionsRecentes.map((t, i) => (
                  <tr key={i} className="border-b">
                    <td>{t.date}</td><td>{t.description}</td><td>{t.montant}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <h3 className="font-semibold mb-4">Transactions</h3>
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left border-b">
                  <th>Date</th><th>Description</th><th>Catégorie</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((t, i) => (
                  <tr key={i} className="border-b">
                    <td>{t.date}</td><td>{t.description}</td><td>{t.categorie}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
