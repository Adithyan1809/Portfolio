import irisImage from '../assets/project_iris_cctv.webp';
import resumePilotImage from '../assets/resumepilot_ui.webp';
import musteringImage from '../assets/mustering_system.webp';

export const caseStudies = [
  {
    slug: 'project-iris',
    title: 'Project IRIS',
    category: 'Computer vision',
    description: 'A real-time video pipeline for 90+ concurrent camera feeds.',
    image: irisImage,
    alt: 'Project IRIS multi-camera monitoring interface',
  },
  {
    slug: 'resumepilot',
    title: 'ResumePilot',
    category: 'Applied AI',
    description: 'An evidence-grounded workflow for resume tailoring and interview preparation.',
    image: resumePilotImage,
    alt: 'ResumePilot dashboard showing a resume analysis',
  },
  {
    slug: 'mustering-system',
    title: 'Mustering Event System',
    category: 'Edge research',
    description: 'Multi-camera personnel tracking for emergency accountability.',
    image: musteringImage,
    alt: 'Mustering system visualizing tracked people and scene activity',
  },
];
