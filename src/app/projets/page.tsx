'use client';

import React, { useState, useEffect, useMemo } from 'react';
import {
  Button,
  Typography,
  Box,
  Modal,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from '@mui/material';
import { PieChart, pieArcLabelClasses } from '@mui/x-charts/PieChart';

// --- Interfaces ---
type ProjectStatus = 'EN_COURS' | 'TERMINE' | 'EN_PAUSE' | 'REJETE';
type TaskStatus = 'A_FAIRE' | 'EN_COURS' | 'EN_PAUSE' | 'TERMINE';

interface IProject {
  id: string;
  titre: string;
  description: string;
  dateCreation: string;
  dateEcheance: string;
  statut: ProjectStatus;
  tasks: ITask[];
}

interface ITask {
  id: string;
  titre: string;
  assigne: string;
  statut: TaskStatus;
  projectId: string;
}

// --- Utils pour afficher le statut lisible ---
const formatProjectStatus = (status: ProjectStatus) => {
  switch (status) {
    case 'EN_COURS': return 'En cours';
    case 'TERMINE': return 'Terminé';
    case 'EN_PAUSE': return 'En pause';
    case 'REJETE': return 'Rejeté';
  }
};

const formatTaskStatus = (status: TaskStatus) => {
  switch (status) {
    case 'A_FAIRE': return 'À faire';
    case 'EN_COURS': return 'En cours';
    case 'EN_PAUSE': return 'En pause';
    case 'TERMINE': return 'Terminé';
  }
};

// --- Styles modales ---
const modalStyle = {
  position: 'absolute' as 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: { xs: 350, sm: 500 },
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 4,
  borderRadius: '12px',
};

// --- Modales ---
function AddProjectModal({ open, onClose, onAddProject }: { open: boolean, onClose: () => void, onAddProject: (newProject: Omit<IProject, 'id' | 'tasks'>) => void }) {
  const [projectData, setProjectData] = useState({
    titre: '',
    description: '',
    dateEcheance: '',
    statut: 'EN_COURS' as ProjectStatus,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | { name?: string; value: unknown }>) => {
    const { name, value } = e.target as HTMLInputElement;
    setProjectData(prev => ({ ...prev, [name as string]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    onAddProject(projectData);
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={modalStyle} className="shadow-lg p-6 flex flex-col gap-4">
        <Typography variant="h5" component="h2" className="text-gray-800 font-semibold mb-4">
          Ajouter un nouveau projet
        </Typography>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <TextField fullWidth label="Titre du projet" name="titre" value={projectData.titre} onChange={handleChange} required />
          <TextField fullWidth label="Description" name="description" value={projectData.description} onChange={handleChange} multiline rows={4} />
          <TextField fullWidth label="Date d'échéance" name="dateEcheance" type="date" value={projectData.dateEcheance} onChange={handleChange} InputLabelProps={{ shrink: true }} required />
          <FormControl fullWidth>
            <InputLabel id="statut-label">Statut</InputLabel>
            <Select labelId="statut-label" name="statut" value={projectData.statut} onChange={handleChange}>
              <MenuItem value="EN_COURS">En cours</MenuItem>
              <MenuItem value="TERMINE">Terminé</MenuItem>
              <MenuItem value="EN_PAUSE">En pause</MenuItem>
              <MenuItem value="REJETE">Rejeté</MenuItem>
            </Select>
          </FormControl>
          <Box className="flex justify-end gap-2 mt-4">
            <Button variant="text" onClick={onClose} className="text-gray-600">Annuler</Button>
            <Button type="submit" variant="contained" className="bg-blue-600 hover:bg-blue-700 text-white">Créer le projet</Button>
          </Box>
        </form>
      </Box>
    </Modal>
  );
}

function AddTaskModal({ open, onClose, onAddTask, projectId }: { open: boolean, onClose: () => void, onAddTask: (newTask: Omit<ITask, 'id'> & { projectId: string }) => void, projectId: string | null }) {
  const [taskData, setTaskData] = useState({ titre: '', assigne: '', statut: 'A_FAIRE' as TaskStatus });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | { name?: string; value: unknown }>) => {
    const { name, value } = e.target as HTMLInputElement;
    setTaskData(prev => ({ ...prev, [name as string]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectId) return;
    onAddTask({ ...taskData, projectId });
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={{ ...modalStyle, width: { xs: 350, sm: 400 } }} className="shadow-lg p-6 flex flex-col gap-4">
        <Typography variant="h5" component="h2" className="text-gray-800 font-semibold mb-4">
          Ajouter une nouvelle tâche
        </Typography>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <TextField fullWidth label="Titre de la tâche" name="titre" value={taskData.titre} onChange={handleChange} required />
          <TextField fullWidth label="Assigné à" name="assigne" value={taskData.assigne} onChange={handleChange} />
          <FormControl fullWidth>
            <InputLabel id="statut-label-task">Statut</InputLabel>
            <Select labelId="statut-label-task" name="statut" value={taskData.statut} onChange={handleChange}>
              <MenuItem value="A_FAIRE">À faire</MenuItem>
              <MenuItem value="EN_COURS">En cours</MenuItem>
              <MenuItem value="EN_PAUSE">En pause</MenuItem>
              <MenuItem value="TERMINE">Terminé</MenuItem>
            </Select>
          </FormControl>
          <Box className="flex justify-end gap-2 mt-4">
            <Button variant="text" onClick={onClose} className="text-gray-600">Annuler</Button>
            <Button type="submit" variant="contained" className="bg-blue-600 hover:bg-blue-700 text-white">Créer la tâche</Button>
          </Box>
        </form>
      </Box>
    </Modal>
  );
}

// --- Fonction pour le graphique ---
const getProjectStatusData = (projects: IProject[]) => {
  const statusCounts: Record<string, number> = { EN_COURS: 0, TERMINE: 0, EN_PAUSE: 0, REJETE: 0 };
  projects.forEach(p => { if (statusCounts[p.statut] !== undefined) statusCounts[p.statut]++; });
  return Object.keys(statusCounts).map((key, index) => ({
    label: formatProjectStatus(key as ProjectStatus),
    value: statusCounts[key],
    color: key === 'EN_COURS' ? '#3b82f6' : key === 'TERMINE' ? '#22c55e' : key === 'EN_PAUSE' ? '#f97316' : '#ef4444',
    id: index,
  }));
};

// --- Composant principal ---
export default function ProjectsAndTasksPage() {
  const [projects, setProjects] = useState<IProject[]>([]);
  const [tasks, setTasks] = useState<ITask[]>([]);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  // --- Fetch projects depuis Prisma API ---
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch('/api/projects');
        const data = await res.json();
        setProjects(data);
        setTasks(data.flatMap((p: IProject) => p.tasks || []));
      } catch (error) {
        console.error('Erreur fetch projects:', error);
      }
    };
    fetchProjects();
  }, []);

  // --- Ajouter projet via API ---
  const handleAddProject = async (newProject: Omit<IProject, 'id' | 'tasks'>) => {
    try {
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProject),
      });
      const savedProject = await res.json();
      setProjects(prev => [savedProject, ...prev]);
    } catch (error) {
      console.error('Erreur création projet:', error);
    }
  };

  // --- Ajouter tâche via API ---
  const handleAddTask = async (newTask: Omit<ITask, 'id'> & { projectId: string }) => {
    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTask),
      });
      const savedTask = await res.json();
      setTasks(prev => [...prev, savedTask]);
    } catch (error) {
      console.error('Erreur création tâche:', error);
    }
  };

  const pieChartData = useMemo(() => getProjectStatusData(projects), [projects]);

  return (
    <div className="p-6 md:p-12 bg-gray-100 min-h-screen">
      <Box className="flex justify-between items-center mb-8">
        <Typography variant="h4" className="font-bold text-gray-900">Gestion des Projets et Tâches</Typography>
        <Button onClick={() => setIsProjectModalOpen(true)} className="bg-blue-600 hover:bg-blue-700 text-white shadow-md" variant="contained">+ Ajouter un projet</Button>
      </Box>

      {/* Statistiques */}
      <Box className="bg-white rounded-lg shadow-md p-6 mb-8">
        <Typography variant="h6" className="text-gray-800 font-semibold mb-4">Statistiques des Projets</Typography>
        {projects.length > 0 ? (
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="w-full md:w-1/2">
              <PieChart
                series={[{ data: pieChartData, arcLabel: (item) => `${item.label} (${item.value})`, outerRadius: 100, innerRadius: 50, arcLabelMinAngle: 30 }]}
                height={200}
                sx={{ [`& .${pieArcLabelClasses.root}`]: { fill: 'white', fontWeight: 'bold' } }}
              />
            </div>
            <div className="w-full md:w-1/2 text-center md:text-left mt-4 md:mt-0">
              {pieChartData.map(d => (
                <Typography key={d.id} variant="body1" className="text-gray-600 mb-2">
                  <strong>{d.label} :</strong> {d.value}
                </Typography>
              ))}
            </div>
          </div>
        ) : (
          <Typography className="text-gray-500 text-center py-4">Créez des projets pour voir les statistiques.</Typography>
        )}
      </Box>

      {/* Liste projets */}
      <Box className="bg-white rounded-lg shadow-md p-6 mb-8">
        <Typography variant="h6" className="text-gray-800 font-semibold mb-4">Liste des Projets</Typography>
        {projects.length === 0 ? (
          <Typography className="text-gray-500 text-center py-8">Aucun projet pour le moment.</Typography>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map(project => (
              <Box key={project.id} className="bg-gray-50 rounded-lg p-4 shadow-sm border border-gray-200">
                <div className="flex justify-between items-center mb-2">
                  <Typography variant="h6" className="font-semibold text-gray-800">{project.titre}</Typography>
                  <Button variant="outlined" size="small" onClick={() => { setSelectedProjectId(project.id); setIsTaskModalOpen(true); }}>+ Tâche</Button>
                </div>
                <Typography className="text-sm text-gray-600 line-clamp-2">{project.description}</Typography>
                <div className="flex justify-between items-center mt-3">
                  <Typography className="text-xs text-gray-500 font-medium">
                    Statut: <span className={`font-bold ${project.statut === 'EN_COURS' ? 'text-blue-500' : project.statut === 'TERMINE' ? 'text-green-500' : project.statut === 'EN_PAUSE' ? 'text-orange-500' : 'text-red-500'}`}>
                      {formatProjectStatus(project.statut)}
                    </span>
                  </Typography>
                  <Typography className="text-xs text-gray-500">Échéance: {project.dateEcheance.slice(0,10)}</Typography>
                </div>
              </Box>
            ))}
          </div>
        )}
      </Box>

      {/* Liste tâches */}
      <Box className="bg-white rounded-lg shadow-md p-6">
        <Typography variant="h6" className="text-gray-800 font-semibold mb-4">Liste des Tâches</Typography>
        {tasks.length === 0 ? (
          <Typography className="text-gray-500 text-center py-8">Aucune tâche pour le moment.</Typography>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tasks.map(task => (
              <Box key={task.id} className="bg-gray-50 rounded-lg p-4 shadow-sm border border-gray-200">
                <Typography variant="h6" className="text-gray-800 font-semibold">{task.titre}</Typography>
                <Typography className="text-sm text-gray-600">Assigné à: {task.assigne}</Typography>
                <Typography className="text-xs text-gray-500 font-medium mt-2">
                  Statut: <span className={`font-bold ${task.statut === 'A_FAIRE' ? 'text-gray-500' : task.statut === 'EN_COURS' ? 'text-blue-500' : task.statut === 'TERMINE' ? 'text-green-500' : 'text-orange-500'}`}>
                    {formatTaskStatus(task.statut)}
                  </span>
                </Typography>
              </Box>
            ))}
          </div>
        )}
      </Box>

      {/* Modales */}
      <AddProjectModal open={isProjectModalOpen} onClose={() => setIsProjectModalOpen(false)} onAddProject={handleAddProject} />
      <AddTaskModal open={isTaskModalOpen} onClose={() => setIsTaskModalOpen(false)} onAddTask={handleAddTask} projectId={selectedProjectId} />
    </div>
  );
}
