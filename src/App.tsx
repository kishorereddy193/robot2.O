import React, { useState } from 'react';
import { DifficultyLevel, PageRoute } from './types';
import { COMPONENTS } from './data/components';
import { PROJECTS } from './data/projects';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ProgressProvider } from './context/ProgressContext';
import { Navbar, Footer } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { LearnPage } from './pages/LearnPage';
import { ComponentsPage, ComponentDetailPage } from './pages/ComponentsPage';
import { BuildLabPage } from './pages/BuildLabPage';
import { ProjectsPage, ProjectDetailPage } from './pages/ProjectsPage';
import { CodeLabPage } from './pages/CodeLabPage';
import { ProgressPage } from './pages/ProgressPage';
import { AboutPage } from './pages/AboutPage';
import { LoginPage } from './pages/LoginPage';

function RoboForgeShell() {
  const [route, setRoute] = useState<PageRoute>('home');
  const [selectedComponentId, setSelectedComponentId] = useState<string>(COMPONENTS[0].id);
  const [selectedProjectId, setSelectedProjectId] = useState<string>(PROJECTS[0].id);
  const [buildLabProjectId, setBuildLabProjectId] = useState<string>(PROJECTS[0].id);
  const [lessonLevel, setLessonLevel] = useState<DifficultyLevel>('Beginner');

  const navigate = (next: PageRoute) => {
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openComponent = (id: string) => {
    setSelectedComponentId(id);
    navigate('component-detail');
  };

  const openProject = (id: string) => {
    setSelectedProjectId(id);
    navigate('project-detail');
  };

  const openBuildLab = (id: string) => {
    setBuildLabProjectId(id);
    navigate('build-lab');
  };

  const openLessonLevel = (level: DifficultyLevel) => {
    setLessonLevel(level);
    navigate('learn');
  };

  const activeComponent =
    COMPONENTS.find((c) => c.id === selectedComponentId) || COMPONENTS[0];
  const activeProject = PROJECTS.find((p) => p.id === selectedProjectId) || PROJECTS[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5FF] text-[#1E1538]">
      <Navbar route={route} onNavigate={navigate} />
      <main className="flex-1">
        {route === 'home' && (
          <HomePage
            onNavigate={navigate}
            onOpenProject={openProject}
            onOpenComponent={openComponent}
            onOpenBuildLab={openBuildLab}
            onOpenLessonLevel={openLessonLevel}
          />
        )}
        {route === 'learn' && <LearnPage initialLevel={lessonLevel} />}
        {route === 'components' && <ComponentsPage onSelectComponent={openComponent} />}
        {route === 'component-detail' && (
          <ComponentDetailPage
            component={activeComponent}
            onBack={() => navigate('components')}
          />
        )}
        {route === 'build-lab' && (
          <BuildLabPage
            initialProjectId={buildLabProjectId}
            onOpenComponent={openComponent}
          />
        )}
        {route === 'projects' && (
          <ProjectsPage
            onSelectProject={openProject}
            onOpenBuildLab={openBuildLab}
          />
        )}
        {route === 'project-detail' && (
          <ProjectDetailPage
            project={activeProject}
            onBack={() => navigate('projects')}
            onOpenBuildLab={openBuildLab}
            onOpenComponent={openComponent}
          />
        )}
        {route === 'code-lab' && <CodeLabPage onOpenProject={openProject} />}
        {route === 'progress' && (
          <ProgressPage
            onNavigate={navigate}
            onOpenProject={openProject}
            onOpenBuildLab={openBuildLab}
          />
        )}
        {route === 'about' && <AboutPage onNavigate={navigate} />}
        {route === 'login' && <LoginPage onNavigate={navigate} />}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ProgressProvider>
        <RoboForgeShell />
      </ProgressProvider>
    </ErrorBoundary>
  );
}
