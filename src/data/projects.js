// Add verified portfolio projects here. Optional fields can be left empty until available.
export const projectCategories = [
  'Web Applications',
  'Desktop Applications',
  'AI Applications',
  'Data & Analytics',
  'Cloud & DevOps',
]

/** @type {Array<{
 * id: string,
 * title: string,
 * category: string,
 * technologies: string[],
 * status: 'Completed' | 'In Progress',
 * course?: string,
 * description: string,
 * focus?: string[],
 * deliverables?: string[],
 * image?: string,
 * youtubeUrl?: string,
 * githubUrl?: string,
 * detailsUrl?: string,
 * }>} */
export const projects = [
  {
    id: 'comp2456-assignment-3',
    title: 'Dashboard Design & AI-Assisted Development',
    category: 'Data & Analytics',
    technologies: ['Microsoft Power BI', 'DAX', 'Microsoft Fabric'],
    status: 'Completed',
    course: 'COMP2456 — Applied Power BI',
    description: 'An AdventureWorks-based Power BI dashboard project focused on data analysis, dashboard design, DAX measures, and AI-assisted development.',
    focus: [
      'Data modeling and relationships',
      'Analytical measures and calculations',
      'Dashboard design and visualization',
      'AI-assisted development using Copilot',
    ],
    deliverables: ['Power BI report', 'Dashboard wireframes', 'Stakeholder brief'],
  },
]
