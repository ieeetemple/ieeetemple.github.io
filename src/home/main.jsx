import { createRoot } from 'react-dom/client';
import HomeInteractive from './HomeInteractive.jsx';
import ProgramGalleries from './ProgramGalleries.jsx';

const container = document.getElementById('home-interactive-root');

if (container) {
  createRoot(container).render(<HomeInteractive />);
}

document.querySelectorAll('[data-program-gallery]').forEach(galleryRoot => {
  createRoot(galleryRoot).render(
    <ProgramGalleries gallery={galleryRoot.dataset.programGallery || 'auto'} />
  );
});
