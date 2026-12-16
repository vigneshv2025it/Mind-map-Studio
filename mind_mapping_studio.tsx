import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  Plus,
  Trash2,
  Edit3,
  Move,
  MousePointer2,
  Share2,
  Undo2,
  Redo2,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Grid,
  Moon,
  Sun,
  Download,
  FileJson,
  Save,
  LayoutDashboard,
  Layers,
  BookOpen,
  Settings,
  Search,
  ArrowLeft,
  Check,
  X,
  Sparkles,
  Copy,
  FileText,
  Compass,
  Link2,
  HelpCircle,
  FolderOpen,
  ChevronRight,
  Sliders,
  Eye
} from 'lucide-react';

// ============================================================================
// CONSTANTS & CURATED DESIGN TOKENS
// ============================================================================

const STORAGE_KEY = 'mind_mapping_studio_maps_v1';
const SETTINGS_KEY = 'mind_mapping_studio_settings_v1';

const NODE_COLORS = [
  { id: 'indigo', label: 'Indigo', bg: '#EEF2FF', border: '#6366F1', text: '#1E1B4B', darkBg: '#1E1B4B', darkBorder: '#818CF8', darkText: '#E0E7FF', swatch: '#6366F1' },
  { id: 'emerald', label: 'Emerald', bg: '#ECFDF5', border: '#10B981', text: '#064E3B', darkBg: '#064E3B', darkBorder: '#34D399', darkText: '#D1FAE5', swatch: '#10B981' },
  { id: 'amber', label: 'Amber', bg: '#FFFBEB', border: '#F59E0B', text: '#78350F', darkBg: '#451A03', darkBorder: '#FBBF24', darkText: '#FEF3C7', swatch: '#F59E0B' },
  { id: 'rose', label: 'Rose', bg: '#FFF1F2', border: '#F43F5E', text: '#881337', darkBg: '#4C0519', darkBorder: '#FB7185', darkText: '#FFE4E6', swatch: '#F43F5E' },
  { id: 'sky', label: 'Sky Blue', bg: '#F0F9FF', border: '#0EA5E9', text: '#0C4A6E', darkBg: '#082F49', darkBorder: '#38BDF8', darkText: '#E0F2FE', swatch: '#0EA5E9' },
  { id: 'violet', label: 'Violet', bg: '#F5F3FF', border: '#8B5CF6', text: '#4C1D95', darkBg: '#2E1065', darkBorder: '#A78BFA', darkText: '#EDE9FE', swatch: '#8B5CF6' },
  { id: 'slate', label: 'Neutral', bg: '#FFFFFF', border: '#64748B', text: '#0F172A', darkBg: '#1E293B', darkBorder: '#94A3B8', darkText: '#F8FAFC', swatch: '#64748B' },
];

const NODE_SHAPES = [
  { id: 'rounded', label: 'Rounded Card' },
  { id: 'pill', label: 'Pill / Stadium' },
  { id: 'ellipse', label: 'Circle / Ellipse' },
  { id: 'diamond', label: 'Diamond / Decision' },
];

const EDGE_STYLES = [
  { id: 'bezier', label: 'Curved Bezier' },
  { id: 'straight', label: 'Straight Line' },
  { id: 'step', label: 'Orthogonal Step' },
];

// ============================================================================
// STARTER TEMPLATES & INITIAL SAMPLE DATA
// ============================================================================

const TEMPLATES = [
  {
    id: 'study-planner',
    name: 'Study Planner',
    category: 'Education & Productivity',
    description: 'Organize semester subjects, weekly revision blocks, exam milestones, and study resources in a clear hierarchy.',
    accent: 'from-indigo-500 to-sky-500',
    badgeColor: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300',
    nodes: [
      { id: 'sp-1', x: 420, y: 260, title: 'Semester Study Plan', notes: 'Goal: 9.0+ CGPA & strong portfolio projects', color: 'indigo', shape: 'pill', width: 210, height: 64 },
      { id: 'sp-2', x: 130, y: 110, title: 'Core Subjects', notes: 'Data Structures, OS, DBMS, Computer Networks', color: 'sky', shape: 'rounded', width: 180, height: 60 },
      { id: 'sp-3', x: 720, y: 110, title: 'Weekly Schedule', notes: '2 hrs daily deep work + Sunday mock tests', color: 'emerald', shape: 'rounded', width: 180, height: 60 },
      { id: 'sp-4', x: 130, y: 420, title: 'Exam Milestones', notes: 'Mid-terms: Week 8 | Finals: Week 16', color: 'amber', shape: 'diamond', width: 190, height: 84 },
      { id: 'sp-5', x: 720, y: 420, title: 'Revision Resources', notes: 'Lecture notes, LeetCode 150, Flashcards', color: 'violet', shape: 'rounded', width: 185, height: 60 },
      { id: 'sp-6', x: -120, y: 50, title: 'Algorithms & Graphs', notes: 'BFS, DFS, Dynamic Programming', color: 'sky', shape: 'pill', width: 175, height: 52 },
      { id: 'sp-7', x: 980, y: 60, title: 'Pomodoro 50/10', notes: '4 focused blocks every evening', color: 'emerald', shape: 'pill', width: 165, height: 52 },
    ],
    edges: [
      { id: 'spe-1', source: 'sp-1', target: 'sp-2', label: 'Subjects', style: 'bezier' },
      { id: 'spe-2', source: 'sp-1', target: 'sp-3', label: 'Routine', style: 'bezier' },
      { id: 'spe-3', source: 'sp-1', target: 'sp-4', label: 'Deadlines', style: 'bezier' },
      { id: 'spe-4', source: 'sp-1', target: 'sp-5', label: 'Materials', style: 'bezier' },
      { id: 'spe-5', source: 'sp-2', target: 'sp-6', label: 'Priority', style: 'bezier' },
      { id: 'spe-6', source: 'sp-3', target: 'sp-7', label: 'Technique', style: 'bezier' },
    ],
  },
  {
    id: 'swot-analysis',
    name: 'SWOT Analysis',
    category: 'Business & Strategy',
    description: 'Evaluate internal Strengths & Weaknesses alongside external Opportunities & Threats for any product or startup.',
    accent: 'from-emerald-500 to-teal-500',
    badgeColor: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300',
    nodes: [
      { id: 'sw-center', x: 430, y: 270, title: 'Product SWOT Analysis', notes: 'Q4 Strategic Assessment for Mind Mapping Studio', color: 'slate', shape: 'ellipse', width: 210, height: 76 },
      { id: 'sw-s', x: 140, y: 110, title: 'Strengths (Internal)', notes: 'Zero-backend local speed, intuitive UI, crisp SVG edges', color: 'emerald', shape: 'rounded', width: 200, height: 64 },
      { id: 'sw-w', x: 720, y: 110, title: 'Weaknesses (Internal)', notes: 'Browser storage limits, single-device offline data', color: 'amber', shape: 'rounded', width: 205, height: 64 },
      { id: 'sw-o', x: 140, y: 430, title: 'Opportunities (External)', notes: 'Student & educator adoption, AI auto-layout plugins', color: 'sky', shape: 'rounded', width: 210, height: 64 },
      { id: 'sw-t', x: 720, y: 430, title: 'Threats (External)', notes: 'Established enterprise whiteboards like Miro & FigJam', color: 'rose', shape: 'rounded', width: 200, height: 64 },
      { id: 'sw-s1', x: -110, y: 110, title: 'Fast & Lightweight', notes: 'Runs smoothly on low-end laptops', color: 'emerald', shape: 'pill', width: 170, height: 50 },
      { id: 'sw-o1', x: -110, y: 430, title: 'Classroom Templates', notes: 'Ready-made study & business frameworks', color: 'sky', shape: 'pill', width: 175, height: 50 },
    ],
    edges: [
      { id: 'swe-1', source: 'sw-center', target: 'sw-s', label: 'Helpful', style: 'bezier' },
      { id: 'swe-2', source: 'sw-center', target: 'sw-w', label: 'Harmful', style: 'bezier' },
      { id: 'swe-3', source: 'sw-center', target: 'sw-o', label: 'Growth', style: 'bezier' },
      { id: 'swe-4', source: 'sw-center', target: 'sw-t', label: 'Risks', style: 'bezier' },
      { id: 'swe-5', source: 'sw-s', target: 'sw-s1', label: '', style: 'bezier' },
      { id: 'swe-6', source: 'sw-o', target: 'sw-o1', label: '', style: 'bezier' },
    ],
  },
  {
    id: 'brainstorm-map',
    name: 'Brainstorm Map',
    category: 'Creative Ideation',
    description: 'Radiate ideas outward from a central theme into features, target users, visual aesthetics, and launch experiments.',
    accent: 'from-violet-500 to-rose-500',
    badgeColor: 'bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300',
    nodes: [
      { id: 'bm-1', x: 430, y: 265, title: 'Next-Gen App Idea', notes: 'Central theme: Visual Thinking Companion', color: 'violet', shape: 'pill', width: 205, height: 66 },
      { id: 'bm-2', x: 150, y: 120, title: 'Target Audience', notes: 'Students, Product Managers, Indie Hackers', color: 'indigo', shape: 'rounded', width: 185, height: 60 },
      { id: 'bm-3', x: 710, y: 120, title: 'Core Differentiators', notes: 'Instant templates, keyboard shortcuts, PNG export', color: 'rose', shape: 'rounded', width: 195, height: 60 },
      { id: 'bm-4', x: 430, y: 65, title: 'Validate MVP?', notes: 'Test with 20 peers before building cloud sync', color: 'amber', shape: 'diamond', width: 180, height: 82 },
      { id: 'bm-5', x: 170, y: 425, title: 'Monetization', notes: 'Free core app + Pro team workspaces', color: 'emerald', shape: 'rounded', width: 180, height: 60 },
      { id: 'bm-6', x: 700, y: 425, title: 'Launch Channels', notes: 'GitHub Portfolio, Product Hunt, LinkedIn Demo', color: 'sky', shape: 'rounded', width: 185, height: 60 },
    ],
    edges: [
      { id: 'bme-1', source: 'bm-1', target: 'bm-2', label: 'Who?', style: 'bezier' },
      { id: 'bme-2', source: 'bm-1', target: 'bm-3', label: 'What?', style: 'bezier' },
      { id: 'bme-3', source: 'bm-1', target: 'bm-4', label: 'Decision', style: 'straight' },
      { id: 'bme-4', source: 'bm-1', target: 'bm-5', label: 'Revenue', style: 'bezier' },
      { id: 'bme-5', source: 'bm-1', target: 'bm-6', label: 'Go-to-Market', style: 'bezier' },
    ],
  },
];

const ANALYSIS_QA = [
  {
    q: '1. What is a Mind Map?',
    a: 'A mind map is a visual, non-linear diagram used to organize information around a central concept. Using nodes (ideas) and directional edges (relationships), it mirrors how human associative memory works—making hierarchies, dependencies, and brainstorms immediately scannable.'
  },
  {
    q: '2. Why are interactive mind maps more useful than traditional notes?',
    a: 'Linear text notes force ideas into rigid top-to-bottom paragraphs, hiding cross-topic connections. Interactive mind maps allow spatial grouping, rapid restructuring via drag-and-drop, visual color/shape coding, and infinite canvas zooming so users see both the big picture and granular details.'
  },
  {
    q: '3. Which feature was the most challenging to build?',
    a: 'Synchronizing coordinate spaces between screen pointer events (mouse/touch drag and wheel zoom) and the transformed infinite canvas (pan offset + scale factor), while simultaneously keeping dynamic SVG Bezier connectors accurately anchored to node boundaries during live dragging.'
  },
  {
    q: '4. How can this application be improved in the future?',
    a: 'Future upgrades include real-time multiplayer collaboration via WebSockets/CRDTs, auto-layout algorithms (force-directed or tidy tree), keyboard-driven rapid node branching (Tab/Enter), rich Markdown/image embeds inside nodes, and cloud backup.'
  },
  {
    q: '5. Which React concepts did you use during development?',
    a: 'Functional components, useState & useEffect for localStorage persistence, useRef for high-frequency pointer/canvas coordinate calculations without re-render lag, useMemo/useCallback for graph edge geometry, custom Undo/Redo history stack state management, and conditional multi-view rendering.'
  }
];

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

const generateId = (prefix = 'id') => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

const formatDate = (isoString) => {
  try {
    const d = new Date(isoString);
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  } catch {
    return 'Just now';
  }
};

const getColorConfig = (colorId) => NODE_COLORS.find((c) => c.id === colorId) || NODE_COLORS[0];

// Compute edge path & label midpoint between source node and target node
function computeEdgeGeometry(sourceNode, targetNode, style = 'bezier') {
  const sw = sourceNode.width || 180;
  const sh = sourceNode.height || 60;
  const tw = targetNode.width || 180;
  const th = targetNode.height || 60;

  const scx = sourceNode.x + sw / 2;
  const scy = sourceNode.y + sh / 2;
  const tcx = targetNode.x + tw / 2;
  const tcy = targetNode.y + th / 2;

  const dx = tcx - scx;
  const dy = tcy - scy;

  // Determine optimal anchor points on bounding box edges
  let sx = scx;
  let sy = scy;
  let tx = tcx;
  let ty = tcy;
  let direction = 'horizontal';

  if (Math.abs(dx) > Math.abs(dy)) {
    direction = 'horizontal';
    if (dx >= 0) {
      sx = sourceNode.x + sw;
      tx = targetNode.x;
    } else {
      sx = sourceNode.x;
      tx = targetNode.x + tw;
    }
  } else {
    direction = 'vertical';
    if (dy >= 0) {
      sy = sourceNode.y + sh;
      ty = targetNode.y;
    } else {
      sy = sourceNode.y;
      ty = targetNode.y + th;
    }
  }

  let path = '';
  const midX = (sx + tx) / 2;
  const midY = (sy + ty) / 2;

  if (style === 'straight') {
    path = `M ${sx} ${sy} L ${tx} ${ty}`;
  } else if (style === 'step') {
    if (direction === 'horizontal') {
      path = `M ${sx} ${sy} L ${midX} ${sy} L ${midX} ${ty} L ${tx} ${ty}`;
    } else {
      path = `M ${sx} ${sy} L ${sx} ${midY} L ${tx} ${midY} L ${tx} ${ty}`;
    }
  } else {
    // Smooth cubic bezier curve
    if (direction === 'horizontal') {
      const offset = Math.max(Math.abs(tx - sx) * 0.45, 40);
      const c1x = dx >= 0 ? sx + offset : sx - offset;
      const c2x = dx >= 0 ? tx - offset : tx + offset;
      path = `M ${sx} ${sy} C ${c1x} ${sy}, ${c2x} ${ty}, ${tx} ${ty}`;
    } else {
      const offset = Math.max(Math.abs(ty - sy) * 0.45, 40);
      const c1y = dy >= 0 ? sy + offset : sy - offset;
      const c2y = dy >= 0 ? ty - offset : ty + offset;
      path = `M ${sx} ${sy} C ${sx} ${c1y}, ${tx} ${c2y}, ${tx} ${ty}`;
    }
  }

  return { path, midX, midY, sx, sy, tx, ty };
}

// Create initial sample map so first-time users immediately see a rich dashboard
function createWelcomeMap() {
  const tpl = TEMPLATES[0];
  return {
    id: 'welcome-map-1',
    title: 'Welcome: Semester Study Plan',
    updatedAt: new Date().toISOString(),
    nodes: JSON.parse(JSON.stringify(tpl.nodes)),
    edges: JSON.parse(JSON.stringify(tpl.edges)),
  };
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Navigation State: 'dashboard' | 'editor' | 'templates' | 'docs'
  const [activeView, setActiveView] = useState('dashboard');

  // App Settings persisted in localStorage
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem(SETTINGS_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to load settings', e);
    }
    return {
      darkMode: false,
      showGrid: true,
      defaultNodeColor: 'indigo',
      defaultNodeShape: 'rounded',
      defaultEdgeStyle: 'bezier',
    };
  });

  // Saved Mind Maps persisted in localStorage
  const [maps, setMaps] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved !== null) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to load maps', e);
    }
    return [createWelcomeMap()];
  });

  // Currently opened map ID in Editor
  const [currentMapId, setCurrentMapId] = useState(null);

  // Toast Notification
  const [toast, setToast] = useState(null);
  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(timer);
  }, [toast]);

  // Persist maps & settings to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(maps));
    } catch (e) {
      console.error('Failed saving maps to localStorage', e);
    }
  }, [maps]);

  useEffect(() => {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch (e) {
      console.error('Failed saving settings', e);
    }
  }, [settings]);

  // Create a brand new empty map
  const handleCreateNewMap = () => {
    const newId = generateId('map');
    const centerNode = {
      id: generateId('node'),
      x: 420,
      y: 260,
      title: 'Central Idea',
      notes: 'Double-click to edit or add connected branches!',
      color: settings.defaultNodeColor,
      shape: settings.defaultNodeShape,
      width: 190,
      height: 64,
    };
    const newMap = {
      id: newId,
      title: `Untitled Mind Map ${maps.length + 1}`,
      updatedAt: new Date().toISOString(),
      nodes: [centerNode],
      edges: [],
    };
    setMaps((prev) => [newMap, ...prev]);
    setCurrentMapId(newId);
    setActiveView('editor');
    showToast('Created new mind map');
  };

  // Create a map from a template
  const handleUseTemplate = (template) => {
    const newId = generateId('map');
    const idMap = {};
    const clonedNodes = template.nodes.map((n) => {
      const freshId = generateId('node');
      idMap[n.id] = freshId;
      return { ...n, id: freshId };
    });
    const clonedEdges = template.edges.map((e) => ({
      ...e,
      id: generateId('edge'),
      source: idMap[e.source] || e.source,
      target: idMap[e.target] || e.target,
    }));

    const newMap = {
      id: newId,
      title: `${template.name} Copy`,
      updatedAt: new Date().toISOString(),
      nodes: clonedNodes,
      edges: clonedEdges,
    };
    setMaps((prev) => [newMap, ...prev]);
    setCurrentMapId(newId);
    setActiveView('editor');
    showToast(`Loaded "${template.name}" template`);
  };

  const handleOpenMap = (id) => {
    setCurrentMapId(id);
    setActiveView('editor');
  };

  const handleDeleteMap = (id) => {
    setMaps((prev) => prev.filter((m) => m.id !== id));
    if (currentMapId === id) {
      setCurrentMapId(null);
      setActiveView('dashboard');
    }
    showToast('Mind map deleted', 'info');
  };

  const handleRenameMap = (id, newTitle) => {
    const trimmed = newTitle.trim();
    if (!trimmed) return;
    setMaps((prev) =>
      prev.map((m) => (m.id === id ? { ...m, title: trimmed, updatedAt: new Date().toISOString() } : m))
    );
  };

  const handleSaveMapState = useCallback((mapId, updatedNodes, updatedEdges, updatedTitle) => {
    setMaps((prev) =>
      prev.map((m) =>
        m.id === mapId
          ? {
              ...m,
              title: updatedTitle !== undefined ? updatedTitle : m.title,
              nodes: updatedNodes,
              edges: updatedEdges,
              updatedAt: new Date().toISOString(),
            }
          : m
      )
    );
  }, []);

  const currentMap = useMemo(() => maps.find((m) => m.id === currentMapId) || null, [maps, currentMapId]);

  return (
    <div className={settings.darkMode ? 'dark' : ''}>
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-200 font-sans selection:bg-indigo-500 selection:text-white">
        {/* Top Navigation Bar (Shown on Dashboard, Templates, Docs; Editor has its own streamlined header) */}
        {activeView !== 'editor' && (
          <header className="sticky top-0 z-30 border-b border-slate-200/80 dark:border-slate-800 bg-white/85 dark:bg-slate-900/85 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
              {/* Brand */}
              <div
                onClick={() => setActiveView('dashboard')}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
                  <Share2 className="w-5 h-5" />
                </div>
                <div>
                  <h1 className="font-bold text-lg tracking-tight leading-none">Mind Mapping Studio</h1>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Visual Idea Workspace</p>
                </div>
              </div>

              {/* Navigation Tabs */}
              <nav className="flex items-center gap-1 sm:gap-2 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-xl">
                <button
                  onClick={() => setActiveView('dashboard')}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    activeView === 'dashboard'
                      ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span className="hidden sm:inline">Dashboard</span>
                </button>
                <button
                  onClick={() => setActiveView('templates')}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    activeView === 'templates'
                      ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Layers className="w-4 h-4" />
                  <span className="hidden sm:inline">Templates</span>
                </button>
                <button
                  onClick={() => setActiveView('docs')}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    activeView === 'docs'
                      ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <BookOpen className="w-4 h-4" />
                  <span className="hidden sm:inline">Guide & Settings</span>
                </button>
              </nav>

              {/* Right Actions */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSettings((s) => ({ ...s, darkMode: !s.darkMode }))}
                  title="Toggle Dark Mode"
                  className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                >
                  {settings.darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
                </button>
                <button
                  onClick={handleCreateNewMap}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-sm shadow-indigo-500/25 transition-all active:scale-95"
                >
                  <Plus className="w-4 h-4" />
                  <span>New Map</span>
                </button>
              </div>
            </div>
          </header>
        )}

        {/* Main Content Switcher */}
        <main className="flex-1 flex flex-col">
          {activeView === 'dashboard' && (
            <DashboardView
              maps={maps}
              onCreateNew={handleCreateNewMap}
              onOpenMap={handleOpenMap}
              onDeleteMap={handleDeleteMap}
              onRenameMap={handleRenameMap}
              onUseTemplate={handleUseTemplate}
              onBrowseTemplates={() => setActiveView('templates')}
            />
          )}

          {activeView === 'templates' && (
            <TemplatesView
              onUseTemplate={handleUseTemplate}
              onCreateBlank={handleCreateNewMap}
            />
          )}

          {activeView === 'docs' && (
            <DocsAndSettingsView
              settings={settings}
              setSettings={setSettings}
              onResetSample={() => {
                const sample = createWelcomeMap();
                sample.id = generateId('welcome');
                setMaps((prev) => [sample, ...prev]);
                showToast('Added sample Study Planner map');
              }}
            />
          )}

          {activeView === 'editor' && currentMap && (
            <CanvasEditorView
              key={currentMap.id}
              mapData={currentMap}
              settings={settings}
              setSettings={setSettings}
              onBack={() => setActiveView('dashboard')}
              onSaveMap={handleSaveMapState}
              showToast={showToast}
            />
          )}
        </main>

        {/* Global Floating Toast */}
        {toast && (
          <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-slate-900 dark:bg-slate-800 text-white text-sm font-medium shadow-xl border border-slate-700/80 animate-bounce">
            <Check className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toast.message}</span>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// 1. DASHBOARD VIEW
// ============================================================================

function DashboardView({
  maps,
  onCreateNew,
  onOpenMap,
  onDeleteMap,
  onRenameMap,
  onUseTemplate,
  onBrowseTemplates,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [renameText, setRenameText] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const filteredMaps = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return maps;
    return maps.filter(
      (m) =>
        m.title.toLowerCase().includes(q) ||
        m.nodes.some((n) => n.title.toLowerCase().includes(q))
    );
  }, [maps, searchQuery]);

  const startRename = (e, map) => {
    e.stopPropagation();
    setEditingId(map.id);
    setRenameText(map.title);
  };

  const commitRename = (id) => {
    if (renameText.trim()) {
      onRenameMap(id, renameText);
    }
    setEditingId(null);
  };

  return (
    <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 p-6 sm:p-10 text-white shadow-xl shadow-indigo-500/15">
        <div className="relative z-10 max-w-2xl space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/15 backdrop-blur-sm border border-white/20">
            <Sparkles className="w-3.5 h-3.5" /> Interactive Visual Thinking Canvas
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Turn scattered thoughts into structured visual maps.
          </h2>
          <p className="text-indigo-100 text-sm sm:text-base leading-relaxed">
            Create draggable idea nodes, connect concepts with dynamic SVG arrows, customize shapes & colors, and export your work anytime—all saved automatically in your browser.
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={onCreateNew}
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-indigo-700 font-bold text-sm shadow-lg hover:bg-indigo-50 transition-all active:scale-95"
            >
              <Plus className="w-4 h-4" />
              Create Blank Map
            </button>
            <button
              onClick={onBrowseTemplates}
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-500/40 hover:bg-indigo-500/60 border border-white/25 text-white font-semibold text-sm backdrop-blur-sm transition-all"
            >
              <Layers className="w-4 h-4" />
              Explore Templates
            </button>
          </div>
        </div>
        {/* Decorative background rings */}
        <div className="hidden md:block absolute -right-12 -bottom-16 w-80 h-80 rounded-full border-[24px] border-white/10 pointer-events-none" />
        <div className="hidden md:block absolute right-24 -top-12 w-48 h-48 rounded-full bg-white/10 blur-2xl pointer-events-none" />
      </section>

      {/* Quick-Launch Starter Templates */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold tracking-tight">Quick-Start Templates</h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Jump straight in with pre-structured frameworks
            </p>
          </div>
          <button
            onClick={onBrowseTemplates}
            className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
          >
            View all <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {TEMPLATES.map((tpl) => (
            <div
              key={tpl.id}
              onClick={() => onUseTemplate(tpl)}
              className="group cursor-pointer rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm hover:shadow-md hover:border-indigo-400 dark:hover:border-indigo-500 transition-all flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${tpl.badgeColor}`}>
                    {tpl.category}
                  </span>
                  <span className="text-xs text-slate-400">{tpl.nodes.length} nodes</span>
                </div>
                <h4 className="font-bold text-base group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {tpl.name}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                  {tpl.description}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                <span>Use Template</span>
                <Plus className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Saved Mind Maps Workspace */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold tracking-tight">
              Your Saved Mind Maps ({maps.length})
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Stored locally in your browser. Click any map to continue editing.
            </p>
          </div>

          {maps.length > 0 && (
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search maps or node text..."
                className="w-full pl-9 pr-4 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          )}
        </div>

        {/* Empty State */}
        {maps.length === 0 ? (
          <div className="rounded-3xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-white/60 dark:bg-slate-900/50 p-12 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <Compass className="w-7 h-7" />
            </div>
            <div className="max-w-md mx-auto space-y-1.5">
              <h4 className="font-bold text-lg">No saved mind maps yet</h4>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Start from a blank infinite canvas or pick one of our starter templates to visualize your ideas.
              </p>
            </div>
            <div className="pt-2 flex justify-center gap-3">
              <button
                onClick={onCreateNew}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-sm"
              >
                <Plus className="w-4 h-4" /> Create Your First Map
              </button>
            </div>
          </div>
        ) : filteredMaps.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center text-sm text-slate-500">
            No mind maps matched "{searchQuery}".
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredMaps.map((map) => (
              <div
                key={map.id}
                onClick={() => onOpenMap(map.id)}
                className="group cursor-pointer rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm hover:shadow-lg hover:border-indigo-400 dark:hover:border-indigo-500 transition-all flex flex-col"
              >
                {/* Mini Visual Preview SVG */}
                <div className="h-36 bg-slate-100/80 dark:bg-slate-950/80 border-b border-slate-100 dark:border-slate-800 relative overflow-hidden p-3">
                  <MiniMapPreview nodes={map.nodes} edges={map.edges} />
                  <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-md text-[11px] font-medium bg-white/90 dark:bg-slate-800/90 text-slate-600 dark:text-slate-300 shadow-sm backdrop-blur-sm">
                    {map.nodes.length} nodes · {map.edges.length} links
                  </div>
                </div>

                {/* Metadata & Actions */}
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    {editingId === map.id ? (
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-1.5"
                      >
                        <input
                          type="text"
                          value={renameText}
                          autoFocus
                          onChange={(e) => setRenameText(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') commitRename(map.id);
                            if (e.key === 'Escape') setEditingId(null);
                          }}
                          className="w-full px-2.5 py-1 text-sm font-bold rounded-lg border border-indigo-500 bg-white dark:bg-slate-800 focus:outline-none"
                        />
                        <button
                          onClick={() => commitRename(map.id)}
                          className="p-1.5 rounded-lg bg-indigo-600 text-white"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <h4 className="font-bold text-base truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {map.title}
                      </h4>
                    )}
                    <p className="text-xs text-slate-400 mt-1">
                      Updated {formatDate(map.updatedAt)}
                    </p>
                  </div>

                  {/* Card Footer Buttons */}
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between"
                  >
                    <button
                      onClick={() => onOpenMap(map.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                    >
                      <FolderOpen className="w-3.5 h-3.5" /> Open Canvas
                    </button>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={(e) => startRename(e, map)}
                        title="Rename Map"
                        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>

                      {confirmDeleteId === map.id ? (
                        <div className="flex items-center gap-1 bg-rose-50 dark:bg-rose-950/60 px-1.5 py-0.5 rounded-lg">
                          <button
                            onClick={() => {
                              onDeleteMap(map.id);
                              setConfirmDeleteId(null);
                            }}
                            className="text-[11px] font-bold text-rose-600 dark:text-rose-400 px-1"
                          >
                            Confirm
                          </button>
                          <button
                            onClick={() => setConfirmDeleteId(null)}
                            className="text-[11px] text-slate-500 px-1"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setConfirmDeleteId(map.id)}
                          title="Delete Map"
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

// Mini SVG thumbnail renderer for Dashboard & Template cards
function MiniMapPreview({ nodes, edges }) {
  if (!nodes || nodes.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center text-xs text-slate-400">
        Empty Canvas
      </div>
    );
  }

  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  nodes.forEach((n) => {
    minX = Math.min(minX, n.x);
    minY = Math.min(minY, n.y);
    maxX = Math.max(maxX, n.x + (n.width || 180));
    maxY = Math.max(maxY, n.y + (n.height || 60));
  });

  const pad = 40;
  const vbX = minX - pad;
  const vbY = minY - pad;
  const vbW = Math.max(maxX - minX + pad * 2, 200);
  const vbH = Math.max(maxY - minY + pad * 2, 120);

  return (
    <svg
      viewBox={`${vbX} ${vbY} ${vbW} ${vbH}`}
      className="w-full h-full pointer-events-none"
      preserveAspectRatio="xMidYMid meet"
    >
      {edges.map((edge) => {
        const s = nodes.find((n) => n.id === edge.source);
        const t = nodes.find((n) => n.id === edge.target);
        if (!s || !t) return null;
        const { path } = computeEdgeGeometry(s, t, edge.style);
        return (
          <path
            key={edge.id}
            d={path}
            fill="none"
            stroke="#94A3B8"
            strokeWidth={Math.max(vbW / 240, 2)}
            strokeOpacity={0.65}
          />
        );
      })}
      {nodes.map((node) => {
        const col = getColorConfig(node.color);
        const w = node.width || 180;
        const h = node.height || 60;
        return (
          <g key={node.id}>
            <rect
              x={node.x}
              y={node.y}
              width={w}
              height={h}
              rx={node.shape === 'pill' || node.shape === 'ellipse' ? h / 2 : 12}
              fill={col.bg}
              stroke={col.border}
              strokeWidth={Math.max(vbW / 220, 2.5)}
            />
          </g>
        );
      })}
    </svg>
  );
}

// ============================================================================
// 2. TEMPLATES GALLERY VIEW
// ============================================================================

function TemplatesView({ onUseTemplate, onCreateBlank }) {
  return (
    <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Starter Templates</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl">
            Accelerate your workflow with curated mind map layouts for academic planning, strategic analysis, and creative brainstorming.
          </p>
        </div>
        <button
          onClick={onCreateBlank}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors self-start"
        >
          <Plus className="w-4 h-4" /> Start From Scratch
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {TEMPLATES.map((tpl) => (
          <div
            key={tpl.id}
            className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col"
          >
            {/* Visual Preview Header */}
            <div className="h-52 bg-slate-100 dark:bg-slate-950 border-b border-slate-200/80 dark:border-slate-800 p-4 relative">
              <MiniMapPreview nodes={tpl.nodes} edges={tpl.edges} />
              <span className={`absolute top-3 left-3 text-xs font-semibold px-3 py-1 rounded-full shadow-sm ${tpl.badgeColor}`}>
                {tpl.category}
              </span>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
              <div className="space-y-2">
                <h3 className="text-xl font-bold">{tpl.name}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {tpl.description}
                </p>
                <div className="pt-2 flex flex-wrap gap-2">
                  <span className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium">
                    {tpl.nodes.length} Pre-built Nodes
                  </span>
                  <span className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium">
                    {tpl.edges.length} Connections
                  </span>
                </div>
              </div>

              <button
                onClick={() => onUseTemplate(tpl)}
                className="w-full py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-md shadow-indigo-500/20 flex items-center justify-center gap-2 transition-all active:scale-95"
              >
                <Sparkles className="w-4 h-4" />
                Use This Template
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 3. SETTINGS & STUDENT PROJECT DOCUMENTATION VIEW
// ============================================================================

function DocsAndSettingsView({ settings, setSettings, onResetSample }) {
  return (
    <div className="max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Settings & Project Documentation</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Configure your default canvas workspace preferences and review the Mind Mapping Studio architecture guide.
        </p>
      </div>

      {/* Workspace Settings Card */}
      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-6">
        <div className="flex items-center gap-2.5 border-b border-slate-100 dark:border-slate-800 pb-4">
          <Sliders className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <h3 className="text-lg font-bold">Workspace Preferences</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Dark Mode */}
          <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
            <div>
              <p className="font-semibold text-sm">Dark Mode Theme</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Switch between light and dark studio UI</p>
            </div>
            <button
              onClick={() => setSettings((s) => ({ ...s, darkMode: !s.darkMode }))}
              className={`w-12 h-7 rounded-full transition-colors p-1 ${
                settings.darkMode ? 'bg-indigo-600' : 'bg-slate-300'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                  settings.darkMode ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Grid Background */}
          <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
            <div>
              <p className="font-semibold text-sm">Canvas Dot Grid</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Show spatial alignment dots on canvas</p>
            </div>
            <button
              onClick={() => setSettings((s) => ({ ...s, showGrid: !s.showGrid }))}
              className={`w-12 h-7 rounded-full transition-colors p-1 ${
                settings.showGrid ? 'bg-indigo-600' : 'bg-slate-300'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                  settings.showGrid ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Default Node Color */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 space-y-2.5">
            <p className="font-semibold text-sm">Default Node Color</p>
            <div className="flex flex-wrap gap-2">
              {NODE_COLORS.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSettings((s) => ({ ...s, defaultNodeColor: c.id }))}
                  className={`w-7 h-7 rounded-full border-2 transition-transform ${
                    settings.defaultNodeColor === c.id ? 'scale-110 ring-2 ring-offset-2 ring-indigo-500 dark:ring-offset-slate-900' : 'opacity-80 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: c.swatch, borderColor: '#fff' }}
                  title={c.label}
                />
              ))}
            </div>
          </div>

          {/* Default Node Shape */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 space-y-2.5">
            <p className="font-semibold text-sm">Default Node Shape</p>
            <div className="flex flex-wrap gap-2">
              {NODE_SHAPES.map((shape) => (
                <button
                  key={shape.id}
                  onClick={() => setSettings((s) => ({ ...s, defaultNodeShape: shape.id }))}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    settings.defaultNodeShape === shape.id
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {shape.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-2 flex items-center justify-between border-t border-slate-100 dark:border-slate-800">
          <p className="text-xs text-slate-500">Need a fresh demo map on your dashboard?</p>
          <button
            onClick={onResetSample}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            + Add Sample Study Map
          </button>
        </div>
      </section>

      {/* Keyboard & Canvas Controls Cheat Sheet */}
      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2.5 border-b border-slate-100 dark:border-slate-800 pb-4">
          <HelpCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          <h3 className="text-lg font-bold">Canvas Controls & Shortcuts</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
            <span className="font-bold block text-slate-800 dark:text-slate-200">Double-Click Canvas</span>
            <span className="text-slate-500">Create a new idea node at cursor position</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
            <span className="font-bold block text-slate-800 dark:text-slate-200">Double-Click Node</span>
            <span className="text-slate-500">Edit node title inline immediately</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
            <span className="font-bold block text-slate-800 dark:text-slate-200">Drag Node Handle / Connect Tool</span>
            <span className="text-slate-500">Link Node A to Node B with a directional arrow</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
            <span className="font-bold block text-slate-800 dark:text-slate-200">Drag Empty Background</span>
            <span className="text-slate-500">Pan infinitely around the workspace</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
            <span className="font-bold block text-slate-800 dark:text-slate-200">Mouse Wheel / Zoom Bar</span>
            <span className="text-slate-500">Zoom in & out smoothly (25% – 200%)</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
            <span className="font-bold block text-slate-800 dark:text-slate-200">Ctrl+Z / Ctrl+Y</span>
            <span className="text-slate-500">Undo or Redo node & connection changes</span>
          </div>
        </div>
      </section>

      {/* Portfolio Analysis Questions & Answers */}
      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-5">
        <div className="flex items-center gap-2.5 border-b border-slate-100 dark:border-slate-800 pb-4">
          <FileText className="w-5 h-5 text-violet-600 dark:text-violet-400" />
          <div>
            <h3 className="text-lg font-bold">Project Documentation & Analysis Q&A</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Reference answers for portfolio submission & viva review</p>
          </div>
        </div>

        <div className="space-y-4">
          {ANALYSIS_QA.map((item, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 space-y-1.5">
              <h4 className="font-bold text-sm text-indigo-700 dark:text-indigo-300">{item.q}</h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// 4. INTERACTIVE INFINITE CANVAS EDITOR VIEW
// ============================================================================

function CanvasEditorView({ mapData, settings, setSettings, onBack, onSaveMap, showToast }) {
  // Core Graph State
  const [title, setTitle] = useState(mapData.title);
  const [nodes, setNodes] = useState(mapData.nodes);
  const [edges, setEdges] = useState(mapData.edges);

  // Undo / Redo History Stacks
  const [past, setPast] = useState([]);
  const [future, setFuture] = useState([]);

  // Viewport Transform State (Pan & Zoom)
  const [pan, setPan] = useState({ x: 80, y: 60 });
  const [zoom, setZoom] = useState(1);

  // Interaction Tools: 'select' | 'add' | 'connect'
  const [tool, setTool] = useState('select');
  const [selectedNodeId, setSelectedNodeId] = useState(null);
  const [selectedEdgeId, setSelectedEdgeId] = useState(null);
  const [connectSourceId, setConnectSourceId] = useState(null);

  // Inline Node Text Editing
  const [inlineEditNodeId, setInlineEditNodeId] = useState(null);
  const [inlineEditText, setInlineEditText] = useState('');

  // Node Search Filter
  const [nodeSearch, setNodeSearch] = useState('');

  // Pointer Dragging Refs
  const canvasRef = useRef(null);
  const dragStateRef = useRef({
    type: null, // 'pan' | 'node' | 'connect-drag'
    nodeId: null,
    startClientX: 0,
    startClientY: 0,
    initialPanX: 0,
    initialPanY: 0,
    initialNodeX: 0,
    initialNodeY: 0,
    hasMoved: false,
    snapshotNodes: null,
    snapshotEdges: null,
  });
  const [liveConnectPointer, setLiveConnectPointer] = useState(null);

  // Helper to commit a state snapshot into Undo history
  const pushHistory = useCallback((prevNodes, prevEdges) => {
    setPast((p) => [...p.slice(-29), { nodes: prevNodes, edges: prevEdges }]);
    setFuture([]);
  }, []);

  const handleUndo = useCallback(() => {
    if (past.length === 0) return;
    const previous = past[past.length - 1];
    setFuture((f) => [{ nodes, edges }, ...f]);
    setPast((p) => p.slice(0, -1));
    setNodes(previous.nodes);
    setEdges(previous.edges);
    setSelectedNodeId(null);
    setSelectedEdgeId(null);
  }, [past, nodes, edges]);

  const handleRedo = useCallback(() => {
    if (future.length === 0) return;
    const next = future[0];
    setPast((p) => [...p, { nodes, edges }]);
    setFuture((f) => f.slice(1));
    setNodes(next.nodes);
    setEdges(next.edges);
  }, [future, nodes, edges]);

  // Auto-save whenever nodes, edges, or title changes
  useEffect(() => {
    const timer = setTimeout(() => {
      onSaveMap(mapData.id, nodes, edges, title);
    }, 350);
    return () => clearTimeout(timer);
  }, [nodes, edges, title, mapData.id, onSaveMap]);

  // Keyboard Shortcuts (Undo, Redo, Delete, Escape)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return;
      }

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) handleRedo();
        else handleUndo();
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        handleRedo();
      } else if (e.key === 'Delete' || e.key === 'Backspace') {
        if (selectedNodeId) {
          e.preventDefault();
          deleteNode(selectedNodeId);
        } else if (selectedEdgeId) {
          e.preventDefault();
          deleteEdge(selectedEdgeId);
        }
      } else if (e.key === 'Escape') {
        setTool('select');
        setConnectSourceId(null);
        setSelectedNodeId(null);
        setSelectedEdgeId(null);
        setInlineEditNodeId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleUndo, handleRedo, selectedNodeId, selectedEdgeId]);

  // Convert screen client coordinates into logical canvas coordinates
  const screenToCanvas = useCallback(
    (clientX, clientY) => {
      const rect = canvasRef.current?.getBoundingClientRect();
      if (!rect) return { x: 0, y: 0 };
      return {
        x: (clientX - rect.left - pan.x) / zoom,
        y: (clientY - rect.top - pan.y) / zoom,
      };
    },
    [pan, zoom]
  );

  // Add a node at specific logical coordinates
  const addNodeAt = useCallback(
    (x, y, parentNodeId = null) => {
      pushHistory(nodes, edges);
      const newNode = {
        id: generateId('node'),
        x: Math.round(x),
        y: Math.round(y),
        title: 'New Idea',
        notes: '',
        color: settings.defaultNodeColor,
        shape: settings.defaultNodeShape,
        width: 180,
        height: 60,
      };
      setNodes((prev) => [...prev, newNode]);
      setSelectedNodeId(newNode.id);
      setSelectedEdgeId(null);

      if (parentNodeId) {
        const newEdge = {
          id: generateId('edge'),
          source: parentNodeId,
          target: newNode.id,
          label: '',
          style: settings.defaultEdgeStyle,
        };
        setEdges((prev) => [...prev, newEdge]);
      }

      return newNode;
    },
    [nodes, edges, pushHistory, settings]
  );

  // Add node near viewport center
  const handleToolbarAddNode = () => {
    const rect = canvasRef.current?.getBoundingClientRect();
    const cx = rect ? (rect.width / 2 - pan.x) / zoom - 90 : 300;
    const cy = rect ? (rect.height / 2 - pan.y) / zoom - 30 : 250;
    // Slight jitter so consecutive nodes don't overlap completely
    const offset = (nodes.length % 6) * 24;
    addNodeAt(cx + offset, cy + offset, selectedNodeId);
    setTool('select');
  };

  const deleteNode = (nodeId) => {
    pushHistory(nodes, edges);
    setNodes((prev) => prev.filter((n) => n.id !== nodeId));
    setEdges((prev) => prev.filter((e) => e.source !== nodeId && e.target !== nodeId));
    if (selectedNodeId === nodeId) setSelectedNodeId(null);
    if (connectSourceId === nodeId) setConnectSourceId(null);
  };

  const deleteEdge = (edgeId) => {
    pushHistory(nodes, edges);
    setEdges((prev) => prev.filter((e) => e.id !== edgeId));
    if (selectedEdgeId === edgeId) setSelectedEdgeId(null);
  };

  const createConnection = useCallback(
    (sourceId, targetId) => {
      if (!sourceId || !targetId || sourceId === targetId) return;
      const exists = edges.some(
        (e) =>
          (e.source === sourceId && e.target === targetId) ||
          (e.source === targetId && e.target === sourceId)
      );
      if (exists) {
        showToast('Nodes are already connected', 'info');
        return;
      }
      pushHistory(nodes, edges);
      const newEdge = {
        id: generateId('edge'),
        source: sourceId,
        target: targetId,
        label: '',
        style: settings.defaultEdgeStyle,
      };
      setEdges((prev) => [...prev, newEdge]);
      setSelectedEdgeId(newEdge.id);
      setSelectedNodeId(null);
    },
    [edges, nodes, pushHistory, settings.defaultEdgeStyle, showToast]
  );

  // Update node properties from Inspector
  const updateNodeProp = (nodeId, patch, recordHistory = true) => {
    if (recordHistory) pushHistory(nodes, edges);
    setNodes((prev) => prev.map((n) => (n.id === nodeId ? { ...n, ...patch } : n)));
  };

  // Update edge properties from Inspector
  const updateEdgeProp = (edgeId, patch, recordHistory = true) => {
    if (recordHistory) pushHistory(nodes, edges);
    setEdges((prev) => prev.map((e) => (e.id === edgeId ? { ...e, ...patch } : e)));
  };

  // Pointer Down on Canvas Background
  const handleCanvasPointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    if (inlineEditNodeId) {
      commitInlineEdit();
    }

    if (tool === 'add') {
      const pt = screenToCanvas(e.clientX, e.clientY);
      addNodeAt(pt.x - 90, pt.y - 30);
      setTool('select');
      return;
    }

    setSelectedNodeId(null);
    setSelectedEdgeId(null);
    if (tool === 'connect') {
      setConnectSourceId(null);
    }

    dragStateRef.current = {
      type: 'pan',
      startClientX: e.clientX,
      startClientY: e.clientY,
      initialPanX: pan.x,
      initialPanY: pan.y,
      hasMoved: false,
    };
  };

  // Pointer Down on a Node
  const handleNodePointerDown = (e, node) => {
    e.stopPropagation();
    if (inlineEditNodeId === node.id) return;
    if (inlineEditNodeId) commitInlineEdit();

    // If Connect Tool is active, handle click-to-connect workflow
    if (tool === 'connect') {
      if (!connectSourceId) {
        setConnectSourceId(node.id);
        setSelectedNodeId(node.id);
        showToast('Now click target node to connect', 'info');
      } else if (connectSourceId === node.id) {
        setConnectSourceId(null);
      } else {
        createConnection(connectSourceId, node.id);
        setConnectSourceId(null);
        setTool('select');
      }
      return;
    }

    setSelectedNodeId(node.id);
    setSelectedEdgeId(null);

    dragStateRef.current = {
      type: 'node',
      nodeId: node.id,
      startClientX: e.clientX,
      startClientY: e.clientY,
      initialNodeX: node.x,
      initialNodeY: node.y,
      hasMoved: false,
      snapshotNodes: nodes,
      snapshotEdges: edges,
    };
  };

  // Pointer Down on Node's Quick-Connect Handle
  const handleConnectHandleDown = (e, node) => {
    e.stopPropagation();
    const pt = screenToCanvas(e.clientX, e.clientY);
    setConnectSourceId(node.id);
    setLiveConnectPointer(pt);
    dragStateRef.current = {
      type: 'connect-drag',
      nodeId: node.id,
      hasMoved: true,
    };
  };

  // Global Pointer Move
  const handleCanvasPointerMove = (e) => {
    const drag = dragStateRef.current;
    if (!drag.type) return;

    if (drag.type === 'pan') {
      const dx = e.clientX - drag.startClientX;
      const dy = e.clientY - drag.startClientY;
      setPan({ x: drag.initialPanX + dx, y: drag.initialPanY + dy });
    } else if (drag.type === 'node') {
      const dx = (e.clientX - drag.startClientX) / zoom;
      const dy = (e.clientY - drag.startClientY) / zoom;
      if (!drag.hasMoved && (Math.abs(dx) > 2 || Math.abs(dy) > 2)) {
        drag.hasMoved = true;
        pushHistory(drag.snapshotNodes, drag.snapshotEdges);
      }
      if (drag.hasMoved) {
        setNodes((prev) =>
          prev.map((n) =>
            n.id === drag.nodeId
              ? { ...n, x: Math.round(drag.initialNodeX + dx), y: Math.round(drag.initialNodeY + dy) }
              : n
          )
        );
      }
    } else if (drag.type === 'connect-drag') {
      const pt = screenToCanvas(e.clientX, e.clientY);
      setLiveConnectPointer(pt);
    }
  };

  // Global Pointer Up
  const handleCanvasPointerUp = (e) => {
    const drag = dragStateRef.current;
    if (drag.type === 'connect-drag') {
      const pt = screenToCanvas(e.clientX, e.clientY);
      // Check if dropped inside any target node
      const targetNode = nodes.find(
        (n) =>
          n.id !== drag.nodeId &&
          pt.x >= n.x - 10 &&
          pt.x <= n.x + (n.width || 180) + 10 &&
          pt.y >= n.y - 10 &&
          pt.y <= n.y + (n.height || 60) + 10
      );
      if (targetNode) {
        createConnection(drag.nodeId, targetNode.id);
      }
      setConnectSourceId(null);
      setLiveConnectPointer(null);
    }
    dragStateRef.current = { type: null };
  };

  // Double Click Canvas to Create Node
  const handleCanvasDoubleClick = (e) => {
    if (e.target !== canvasRef.current && !e.target.dataset?.canvasLayer) return;
    const pt = screenToCanvas(e.clientX, e.clientY);
    const created = addNodeAt(pt.x - 90, pt.y - 30);
    setInlineEditNodeId(created.id);
    setInlineEditText(created.title);
  };

  // Wheel Zoom
  const handleWheel = (e) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.08 : 0.92;
    setZoom((z) => Math.min(2, Math.max(0.25, Number((z * factor).toFixed(2)))));
  };

  const commitInlineEdit = () => {
    if (!inlineEditNodeId) return;
    const trimmed = inlineEditText.trim();
    if (trimmed) {
      updateNodeProp(inlineEditNodeId, { title: trimmed }, true);
    }
    setInlineEditNodeId(null);
  };

  // Fit all nodes nicely in view
  const handleFitView = () => {
    if (nodes.length === 0) {
      setPan({ x: 80, y: 60 });
      setZoom(1);
      return;
    }
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    nodes.forEach((n) => {
      minX = Math.min(minX, n.x);
      minY = Math.min(minY, n.y);
      maxX = Math.max(maxX, n.x + (n.width || 180));
      maxY = Math.max(maxY, n.y + (n.height || 60));
    });

    const contentW = maxX - minX + 160;
    const contentH = maxY - minY + 160;
    const nextZoom = Math.min(1.15, Math.max(0.35, Math.min(rect.width / contentW, rect.height / contentH)));
    const nextPanX = (rect.width - (maxX - minX) * nextZoom) / 2 - minX * nextZoom;
    const nextPanY = (rect.height - (maxY - minY) * nextZoom) / 2 - minY * nextZoom;

    setZoom(Number(nextZoom.toFixed(2)));
    setPan({ x: Math.round(nextPanX), y: Math.round(nextPanY) });
  };

  // Focus camera on a searched node
  const focusOnNode = (node) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    setSelectedNodeId(node.id);
    setPan({
      x: Math.round(rect.width / 2 - (node.x + (node.width || 180) / 2) * zoom),
      y: Math.round(rect.height / 2 - (node.y + (node.height || 60) / 2) * zoom),
    });
  };

  // Export Map as JSON file
  const handleExportJSON = () => {
    const payload = {
      app: 'Mind Mapping Studio',
      exportedAt: new Date().toISOString(),
      title,
      nodes,
      edges,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'mind-map'}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Exported mind map as JSON');
  };

  // Export Map as PNG image using native HTML5 Canvas rendering (100% self-contained, reliable)
  const handleExportPNG = () => {
    if (nodes.length === 0) {
      showToast('Add at least one node before exporting PNG', 'info');
      return;
    }

    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    nodes.forEach((n) => {
      minX = Math.min(minX, n.x);
      minY = Math.min(minY, n.y);
      maxX = Math.max(maxX, n.x + (n.width || 180));
      maxY = Math.max(maxY, n.y + (n.height || 60));
    });

    const padding = 70;
    const width = Math.max(maxX - minX + padding * 2, 400);
    const height = Math.max(maxY - minY + padding * 2, 300);
    const scale = 2; // Retina crispness

    const canvas = document.createElement('canvas');
    canvas.width = width * scale;
    canvas.height = height * scale;
    const ctx = canvas.getContext('2d');
    ctx.scale(scale, scale);

    // Background
    ctx.fillStyle = settings.darkMode ? '#0F172A' : '#F8FAFC';
    ctx.fillRect(0, 0, width, height);

    // Subtle dots
    ctx.fillStyle = settings.darkMode ? '#1E293B' : '#CBD5E1';
    for (let gx = 20; gx < width; gx += 24) {
      for (let gy = 20; gy < height; gy += 24) {
        ctx.beginPath();
        ctx.arc(gx, gy, 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const offsetX = -minX + padding;
    const offsetY = -minY + padding;

    // Draw Edges
    edges.forEach((edge) => {
      const s = nodes.find((n) => n.id === edge.source);
      const t = nodes.find((n) => n.id === edge.target);
      if (!s || !t) return;

      const sAdj = { ...s, x: s.x + offsetX, y: s.y + offsetY };
      const tAdj = { ...t, x: t.x + offsetX, y: t.y + offsetY };
      const { path, tx, ty, sx, sy, midX, midY } = computeEdgeGeometry(sAdj, tAdj, edge.style);

      const p2d = new Path2D(path);
      ctx.strokeStyle = settings.darkMode ? '#64748B' : '#94A3B8';
      ctx.lineWidth = 2.2;
      ctx.stroke(p2d);

      // Arrowhead
      const angle = Math.atan2(ty - sy, tx - sx);
      ctx.fillStyle = settings.darkMode ? '#64748B' : '#94A3B8';
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(tx - 10 * Math.cos(angle - Math.PI / 6), ty - 10 * Math.sin(angle - Math.PI / 6));
      ctx.lineTo(tx - 10 * Math.cos(angle + Math.PI / 6), ty - 10 * Math.sin(angle + Math.PI / 6));
      ctx.closePath();
      ctx.fill();

      if (edge.label) {
        ctx.font = '600 11px sans-serif';
        const tw = ctx.measureText(edge.label).width + 12;
        ctx.fillStyle = settings.darkMode ? '#1E293B' : '#FFFFFF';
        ctx.fillRect(midX - tw / 2, midY - 10, tw, 20);
        ctx.fillStyle = settings.darkMode ? '#CBD5E1' : '#475569';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(edge.label, midX, midY);
      }
    });

    // Draw Nodes
    nodes.forEach((node) => {
      const col = getColorConfig(node.color);
      const x = node.x + offsetX;
      const y = node.y + offsetY;
      const w = node.width || 180;
      const h = node.height || 60;

      ctx.fillStyle = settings.darkMode ? col.darkBg : col.bg;
      ctx.strokeStyle = settings.darkMode ? col.darkBorder : col.border;
      ctx.lineWidth = 2.2;

      ctx.beginPath();
      if (node.shape === 'diamond') {
        ctx.moveTo(x + w / 2, y);
        ctx.lineTo(x + w, y + h / 2);
        ctx.lineTo(x + w / 2, y + h);
        ctx.lineTo(x, y + h / 2);
        ctx.closePath();
      } else if (node.shape === 'ellipse') {
        ctx.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2);
      } else {
        const r = node.shape === 'pill' ? h / 2 : 14;
        ctx.roundRect(x, y, w, h, r);
      }
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = settings.darkMode ? col.darkText : col.text;
      ctx.font = 'bold 13px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(node.title.slice(0, 26), x + w / 2, y + h / 2, w - 24);
    });

    // Watermark footer
    ctx.fillStyle = settings.darkMode ? '#475569' : '#94A3B8';
    ctx.font = '500 11px sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(`${title} • Mind Mapping Studio`, width - 20, height - 16);

    const link = document.createElement('a');
    link.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'mind-map'}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    showToast('Exported mind map as PNG');
  };

  const selectedNode = useMemo(() => nodes.find((n) => n.id === selectedNodeId) || null, [nodes, selectedNodeId]);
  const selectedEdge = useMemo(() => edges.find((e) => e.id === selectedEdgeId) || null, [edges, selectedEdgeId]);

  const matchingSearchNodes = useMemo(() => {
    const q = nodeSearch.trim().toLowerCase();
    if (!q) return [];
    return nodes.filter(
      (n) => n.title.toLowerCase().includes(q) || (n.notes && n.notes.toLowerCase().includes(q))
    );
  }, [nodes, nodeSearch]);

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-slate-100 dark:bg-slate-950 select-none">
      {/* Top Studio Header */}
      <header className="h-14 shrink-0 z-30 px-3 sm:px-5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-between gap-2">
        {/* Left: Back + Editable Map Title */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            onClick={() => {
              onSaveMap(mapData.id, nodes, edges, title);
              onBack();
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Dashboard</span>
          </button>

          <div className="h-5 w-px bg-slate-200 dark:bg-slate-700" />

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="font-bold text-sm sm:text-base bg-transparent border border-transparent hover:border-slate-200 dark:hover:border-slate-700 focus:border-indigo-500 focus:bg-slate-50 dark:focus:bg-slate-800 rounded-lg px-2.5 py-1 focus:outline-none truncate max-w-[160px] sm:max-w-xs"
            aria-label="Mind Map Title"
          />
        </div>

        {/* Center: Search Nodes */}
        <div className="hidden md:flex items-center relative w-64">
          <Search className="w-3.5 h-3.5 absolute left-3 text-slate-400" />
          <input
            type="text"
            value={nodeSearch}
            onChange={(e) => setNodeSearch(e.target.value)}
            placeholder="Find node in map..."
            className="w-full pl-8 pr-7 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          {nodeSearch && (
            <button
              onClick={() => setNodeSearch('')}
              className="absolute right-2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}

          {/* Quick Search Dropdown */}
          {matchingSearchNodes.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl py-1 z-50 max-h-48 overflow-y-auto">
              {matchingSearchNodes.map((n) => (
                <button
                  key={n.id}
                  onClick={() => {
                    focusOnNode(n);
                    setNodeSearch('');
                  }}
                  className="w-full text-left px-3 py-1.5 text-xs hover:bg-indigo-50 dark:hover:bg-indigo-950/60 flex items-center justify-between"
                >
                  <span className="font-medium truncate">{n.title}</span>
                  <span className="text-[10px] text-indigo-500">Jump</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Save & Export Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            onClick={handleExportJSON}
            title="Export JSON"
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <FileJson className="w-3.5 h-3.5 text-amber-500" />
            <span className="hidden lg:inline">JSON</span>
          </button>

          <button
            onClick={handleExportPNG}
            title="Export PNG Image"
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-emerald-500" />
            <span className="hidden lg:inline">PNG</span>
          </button>

          <button
            onClick={() => {
              onSaveMap(mapData.id, nodes, edges, title);
              showToast('Saved locally to browser storage');
            }}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-sm transition-all active:scale-95"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save</span>
          </button>
        </div>
      </header>

      {/* Workspace Body */}
      <div className="flex-1 relative overflow-hidden flex">
        {/* Floating Top-Center Primary Toolbar */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1 p-1.5 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200 dark:border-slate-800 shadow-lg max-w-[95vw] overflow-x-auto">
          <button
            onClick={() => {
              setTool('select');
              setConnectSourceId(null);
            }}
            title="Select & Move (V)"
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all shrink-0 ${
              tool === 'select'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <MousePointer2 className="w-4 h-4" />
            <span className="hidden sm:inline">Select</span>
          </button>

          <button
            onClick={handleToolbarAddNode}
            title="Add Idea Node"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all shrink-0"
          >
            <Plus className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span>Add Node</span>
          </button>

          <button
            onClick={() => {
              setTool((t) => (t === 'connect' ? 'select' : 'connect'));
              setConnectSourceId(null);
            }}
            title="Connect Two Nodes"
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all shrink-0 ${
              tool === 'connect'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Link2 className="w-4 h-4" />
            <span>Connect</span>
          </button>

          <div className="h-5 w-px bg-slate-200 dark:bg-slate-700 mx-1 shrink-0" />

          <button
            onClick={handleUndo}
            disabled={past.length === 0}
            title="Undo (Ctrl+Z)"
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35 transition-colors shrink-0"
          >
            <Undo2 className="w-4 h-4" />
          </button>

          <button
            onClick={handleRedo}
            disabled={future.length === 0}
            title="Redo (Ctrl+Y)"
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35 transition-colors shrink-0"
          >
            <Redo2 className="w-4 h-4" />
          </button>

          <div className="h-5 w-px bg-slate-200 dark:bg-slate-700 mx-1 shrink-0" />

          <button
            onClick={() => setSettings((s) => ({ ...s, showGrid: !s.showGrid }))}
            title="Toggle Grid"
            className={`p-2 rounded-xl transition-colors shrink-0 ${
              settings.showGrid
                ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60'
                : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Grid className="w-4 h-4" />
          </button>

          <button
            onClick={() => setSettings((s) => ({ ...s, darkMode: !s.darkMode }))}
            title="Toggle Dark Mode"
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0"
          >
            {settings.darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>

        {/* Connect Mode Helper Banner */}
        {tool === 'connect' && (
          <div className="absolute top-20 left-1/2 -translate-x-1/2 z-20 px-4 py-1.5 rounded-full bg-emerald-600 text-white text-xs font-semibold shadow-md flex items-center gap-2">
            <span>
              {connectSourceId
                ? 'Step 2: Click a target node to complete the arrow'
                : 'Step 1: Click a source node to start connecting'}
            </span>
            <button
              onClick={() => {
                setTool('select');
                setConnectSourceId(null);
              }}
              className="underline ml-1"
            >
              Cancel
            </button>
          </div>
        )}

        {/* Interactive Infinite Canvas Surface */}
        <div
          ref={canvasRef}
          onPointerDown={handleCanvasPointerDown}
          onPointerMove={handleCanvasPointerMove}
          onPointerUp={handleCanvasPointerUp}
          onDoubleClick={handleCanvasDoubleClick}
          onWheel={handleWheel}
          className={`flex-1 relative overflow-hidden touch-none ${
            tool === 'connect' ? 'cursor-crosshair' : 'cursor-grab active:cursor-grabbing'
          }`}
          style={{
            backgroundImage: settings.showGrid
              ? `radial-gradient(${settings.darkMode ? '#334155' : '#CBD5E1'} 1.25px, transparent 1.25px)`
              : 'none',
            backgroundSize: `${24 * zoom}px ${24 * zoom}px`,
            backgroundPosition: `${pan.x}px ${pan.y}px`,
          }}
        >
          {/* Transformed World Layer */}
          <div
            data-canvas-layer="true"
            className="absolute top-0 left-0 origin-top-left"
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            }}
          >
            {/* SVG Connections Layer */}
            <svg
              className="overflow-visible pointer-events-none"
              style={{ width: 1, height: 1 }}
            >
              <defs>
                <marker
                  id="arrow-default"
                  markerWidth="10"
                  markerHeight="10"
                  refX="8"
                  refY="5"
                  orient="auto"
                >
                  <path d="M 0 1 L 9 5 L 0 9 z" fill={settings.darkMode ? '#64748B' : '#94A3B8'} />
                </marker>
                <marker
                  id="arrow-selected"
                  markerWidth="10"
                  markerHeight="10"
                  refX="8"
                  refY="5"
                  orient="auto"
                >
                  <path d="M 0 1 L 9 5 L 0 9 z" fill="#6366F1" />
                </marker>
              </defs>

              {edges.map((edge) => {
                const sourceNode = nodes.find((n) => n.id === edge.source);
                const targetNode = nodes.find((n) => n.id === edge.target);
                if (!sourceNode || !targetNode) return null;

                const { path, midX, midY } = computeEdgeGeometry(sourceNode, targetNode, edge.style);
                const isSelected = selectedEdgeId === edge.id;

                return (
                  <g key={edge.id} className="pointer-events-auto cursor-pointer">
                    {/* Invisible wide hit-target for easy clicking/tapping */}
                    <path
                      d={path}
                      fill="none"
                      stroke="transparent"
                      strokeWidth={18}
                      onPointerDown={(e) => {
                        e.stopPropagation();
                        setSelectedEdgeId(edge.id);
                        setSelectedNodeId(null);
                      }}
                    />
                    {/* Visible SVG Connector Path */}
                    <path
                      d={path}
                      fill="none"
                      stroke={isSelected ? '#6366F1' : settings.darkMode ? '#64748B' : '#94A3B8'}
                      strokeWidth={isSelected ? 3 : 2.25}
                      markerEnd={isSelected ? 'url(#arrow-selected)' : 'url(#arrow-default)'}
                      className="transition-colors"
                      onPointerDown={(e) => {
                        e.stopPropagation();
                        setSelectedEdgeId(edge.id);
                        setSelectedNodeId(null);
                      }}
                    />

                    {/* Optional Connection Label */}
                    {edge.label && (
                      <g
                        transform={`translate(${midX}, ${midY})`}
                        onPointerDown={(e) => {
                          e.stopPropagation();
                          setSelectedEdgeId(edge.id);
                          setSelectedNodeId(null);
                        }}
                      >
                        <rect
                          x={-(edge.label.length * 3.8 + 10)}
                          y={-11}
                          width={edge.label.length * 7.6 + 20}
                          height={22}
                          rx={8}
                          fill={settings.darkMode ? '#1E293B' : '#FFFFFF'}
                          stroke={isSelected ? '#6366F1' : settings.darkMode ? '#334155' : '#E2E8F0'}
                          strokeWidth={1.5}
                        />
                        <text
                          textAnchor="middle"
                          dominantBaseline="central"
                          fill={settings.darkMode ? '#E2E8F0' : '#334155'}
                          fontSize="11"
                          fontWeight="600"
                        >
                          {edge.label}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}

              {/* Live rubber-band line while dragging a connection handle */}
              {connectSourceId && liveConnectPointer && (() => {
                const src = nodes.find((n) => n.id === connectSourceId);
                if (!src) return null;
                const sx = src.x + (src.width || 180) / 2;
                const sy = src.y + (src.height || 60) / 2;
                return (
                  <line
                    x1={sx}
                    y1={sy}
                    x2={liveConnectPointer.x}
                    y2={liveConnectPointer.y}
                    stroke="#10B981"
                    strokeWidth={2.5}
                    strokeDasharray="6 4"
                    markerEnd="url(#arrow-selected)"
                  />
                );
              })()}
            </svg>

            {/* Positioned Interactive Nodes Layer */}
            {nodes.map((node) => {
              const col = getColorConfig(node.color);
              const isSelected = selectedNodeId === node.id;
              const isConnectSource = connectSourceId === node.id;
              const isSearchMatch =
                nodeSearch.trim() !== '' &&
                (node.title.toLowerCase().includes(nodeSearch.toLowerCase()) ||
                  (node.notes && node.notes.toLowerCase().includes(nodeSearch.toLowerCase())));

              const shapeClass =
                node.shape === 'pill'
                  ? 'rounded-full'
                  : node.shape === 'ellipse'
                  ? 'rounded-[50%]'
                  : 'rounded-2xl';

              const isDiamond = node.shape === 'diamond';

              return (
                <div
                  key={node.id}
                  onPointerDown={(e) => handleNodePointerDown(e, node)}
                  onDoubleClick={(e) => {
                    e.stopPropagation();
                    setInlineEditNodeId(node.id);
                    setInlineEditText(node.title);
                  }}
                  style={{
                    left: node.x,
                    top: node.y,
                    width: node.width || 180,
                    minHeight: node.height || 60,
                    backgroundColor: isDiamond ? 'transparent' : settings.darkMode ? col.darkBg : col.bg,
                    borderColor: isDiamond ? 'transparent' : settings.darkMode ? col.darkBorder : col.border,
                    color: settings.darkMode ? col.darkText : col.text,
                  }}
                  className={`group absolute flex flex-col items-center justify-center px-4 py-2.5 text-center transition-shadow cursor-grab active:cursor-grabbing ${
                    isDiamond ? '' : `border-2 shadow-md ${shapeClass}`
                  } ${
                    isSelected
                      ? 'ring-4 ring-indigo-500/35 shadow-xl z-10'
                      : 'hover:shadow-lg'
                  } ${isConnectSource ? 'ring-4 ring-emerald-500/50' : ''} ${
                    isSearchMatch ? 'ring-4 ring-amber-400 animate-pulse' : ''
                  }`}
                >
                  {/* Diamond SVG Backdrop when shape === 'diamond' */}
                  {isDiamond && (
                    <svg
                      viewBox="0 0 100 100"
                      preserveAspectRatio="none"
                      className="absolute inset-0 w-full h-full pointer-events-none drop-shadow-md"
                    >
                      <polygon
                        points="50,2 98,50 50,98 2,50"
                        fill={settings.darkMode ? col.darkBg : col.bg}
                        stroke={settings.darkMode ? col.darkBorder : col.border}
                        strokeWidth="3"
                      />
                    </svg>
                  )}

                  {/* Node Content */}
                  <div className="relative z-10 w-full">
                    {inlineEditNodeId === node.id ? (
                      <input
                        type="text"
                        value={inlineEditText}
                        autoFocus
                        onChange={(e) => setInlineEditText(e.target.value)}
                        onBlur={commitInlineEdit}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') commitInlineEdit();
                          if (e.key === 'Escape') setInlineEditNodeId(null);
                        }}
                        onPointerDown={(e) => e.stopPropagation()}
                        className="w-full text-center text-xs sm:text-sm font-bold bg-white/90 dark:bg-slate-900/90 text-slate-900 dark:text-white rounded px-1.5 py-0.5 focus:outline-none border border-indigo-500"
                      />
                    ) : (
                      <>
                        <p className="font-bold text-xs sm:text-sm leading-snug break-words">
                          {node.title}
                        </p>
                        {node.notes && !isDiamond && (
                          <p className="text-[10px] opacity-75 mt-1 line-clamp-2 leading-tight">
                            {node.notes}
                          </p>
                        )}
                      </>
                    )}
                  </div>

                  {/* Quick-Connect Drag Handle (Right Edge) */}
                  <button
                    onPointerDown={(e) => handleConnectHandleDown(e, node)}
                    title="Drag to connect to another node"
                    className="opacity-0 group-hover:opacity-100 focus:opacity-100 absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-md flex items-center justify-center transition-opacity cursor-crosshair z-20"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>

                  {/* Quick-Branch Child Button (Bottom Edge) */}
                  <button
                    onPointerDown={(e) => {
                      e.stopPropagation();
                      addNodeAt(node.x + 40, node.y + (node.height || 60) + 65, node.id);
                    }}
                    title="Add connected child node"
                    className="opacity-0 group-hover:opacity-100 focus:opacity-100 absolute -bottom-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white shadow-md flex items-center justify-center transition-opacity z-20"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Empty Canvas Hint */}
          {nodes.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="px-6 py-4 rounded-2xl bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-lg text-center space-y-1">
                <p className="font-bold text-sm">Canvas is empty</p>
                <p className="text-xs text-slate-500">Double-click anywhere or click "Add Node" above to begin.</p>
              </div>
            </div>
          )}

          {/* Bottom-Left Floating Zoom & Fit Controls */}
          <div className="absolute bottom-4 left-4 z-20 flex items-center gap-1 p-1.5 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200 dark:border-slate-800 shadow-lg">
            <button
              onClick={() => setZoom((z) => Math.max(0.25, Number((z - 0.15).toFixed(2))))}
              title="Zoom Out"
              className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              onClick={() => setZoom(1)}
              title="Reset Zoom to 100%"
              className="px-2.5 py-1 text-xs font-bold tabular-nums text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              onClick={() => setZoom((z) => Math.min(2, Number((z + 0.15).toFixed(2))))}
              title="Zoom In"
              className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <div className="h-4 w-px bg-slate-200 dark:bg-slate-700 mx-0.5" />
            <button
              onClick={handleFitView}
              title="Fit All Nodes to Screen"
              className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Floating Inspector Panel (Shown when a Node or Edge is selected) */}
        {(selectedNode || selectedEdge) && (
          <aside className="w-72 sm:w-80 shrink-0 z-20 border-l border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md p-4 sm:p-5 overflow-y-auto flex flex-col justify-between gap-6 shadow-xl">
            {selectedNode && (
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                  <h3 className="font-bold text-sm">Customize Node</h3>
                  <button
                    onClick={() => setSelectedNodeId(null)}
                    className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Title Input */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Idea Title
                  </label>
                  <input
                    type="text"
                    value={selectedNode.title}
                    onChange={(e) => updateNodeProp(selectedNode.id, { title: e.target.value }, false)}
                    className="w-full px-3 py-2 text-sm font-semibold rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                {/* Internal Notes */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Internal Notes
                  </label>
                  <textarea
                    rows={3}
                    value={selectedNode.notes || ''}
                    placeholder="Add details, links, or study notes..."
                    onChange={(e) => updateNodeProp(selectedNode.id, { notes: e.target.value }, false)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                  />
                </div>

                {/* Color Palette */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Node Color
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {NODE_COLORS.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => updateNodeProp(selectedNode.id, { color: c.id }, true)}
                        className={`w-7 h-7 rounded-full border-2 transition-transform ${
                          selectedNode.color === c.id
                            ? 'scale-110 ring-2 ring-offset-2 ring-indigo-500 dark:ring-offset-slate-900'
                            : 'opacity-80 hover:opacity-100'
                        }`}
                        style={{ backgroundColor: c.swatch, borderColor: '#fff' }}
                        title={c.label}
                      />
                    ))}
                  </div>
                </div>

                {/* Shape Selector */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Node Shape
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {NODE_SHAPES.map((shape) => (
                      <button
                        key={shape.id}
                        onClick={() => {
                          const sizePatch =
                            shape.id === 'diamond'
                              ? { width: 190, height: 84 }
                              : { width: 180, height: 60 };
                          updateNodeProp(selectedNode.id, { shape: shape.id, ...sizePatch }, true);
                        }}
                        className={`px-2.5 py-2 rounded-xl text-xs font-medium border text-left transition-all ${
                          selectedNode.shape === shape.id
                            ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                            : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
                        }`}
                      >
                        {shape.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="pt-2 space-y-2">
                  <button
                    onClick={() =>
                      addNodeAt(
                        selectedNode.x + 220,
                        selectedNode.y + 40,
                        selectedNode.id
                      )
                    }
                    className="w-full py-2.5 px-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Connected Child
                  </button>

                  <button
                    onClick={() => {
                      setTool('connect');
                      setConnectSourceId(selectedNode.id);
                      showToast('Click another node to link', 'info');
                    }}
                    className="w-full py-2.5 px-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Link2 className="w-3.5 h-3.5" /> Connect From Here
                  </button>
                </div>
              </div>
            )}

            {selectedEdge && (
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                  <h3 className="font-bold text-sm">Customize Connection</h3>
                  <button
                    onClick={() => setSelectedEdgeId(null)}
                    className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Edge Label */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Relationship Label (Optional)
                  </label>
                  <input
                    type="text"
                    value={selectedEdge.label || ''}
                    placeholder="e.g., leads to, depends on..."
                    onChange={(e) => updateEdgeProp(selectedEdge.id, { label: e.target.value }, false)}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                {/* Line Style */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Connector Style
                  </label>
                  <div className="space-y-1.5">
                    {EDGE_STYLES.map((st) => (
                      <button
                        key={st.id}
                        onClick={() => updateEdgeProp(selectedEdge.id, { style: st.id }, true)}
                        className={`w-full px-3 py-2 rounded-xl text-xs font-medium border text-left transition-all ${
                          (selectedEdge.style || 'bezier') === st.id
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        {st.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Delete Selected Item Footer */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={() => {
                  if (selectedNode) deleteNode(selectedNode.id);
                  if (selectedEdge) deleteEdge(selectedEdge.id);
                }}
                className="w-full py-2.5 px-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-950 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Delete {selectedNode ? 'Node' : 'Connection'}
              </button>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}