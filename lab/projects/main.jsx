import { createRoot } from 'react-dom/client';
import ProjectsLab from './ProjectsLab';
import '../../src/index.css';
import '../../src/App.css';
import '../../src/components/header.css';
import '../../src/components/hero/hero.css';
import '../../src/components/projects/projects.css';

// Open at the experiment, with the original sections reachable in both directions.
if (!location.hash) history.replaceState(null, '', '#projects');

createRoot(document.getElementById('root')).render(<ProjectsLab />);
