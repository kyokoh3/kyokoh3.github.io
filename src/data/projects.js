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
    technologies: ['Microsoft Power BI', 'DAX (Data Analysis Expressions)', 'Microsoft Fabric'],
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
  {
    id: 'comp3679-assignment-4',
    title: 'Assignment 4: Sales Data Pipeline with Azure Data Factory',
    category: 'Data & Analytics',
    technologies: ['Azure Data Factory (ADF)', 'Azure SQL Database', 'Azure Blob Storage'],
    status: 'Completed',
    course: 'COMP3679 — Azure and SQL Analytics Tools',
    description: 'Developing a data pipeline to extract, transform, aggregate, and export sales data using Azure Data Factory.',
    focus: [
      'Data extraction and transformation',
      'SQL joins and data filtering',
      'Data aggregation',
      'Cloud data integration',
    ],
  },
  {
    id: 'comp3679-optional-bonus-data-formulator',
    title: 'Optional Bonus Assignment: Data Formulator',
    category: 'Data & Analytics',
    technologies: ['Data Formulator'],
    status: 'Completed',
    course: 'COMP3679 — Azure and SQL Analytics Tools',
    description: 'Exploring AI-assisted data visualization and data exploration through Microsoft\'s Data Formulator.',
    focus: [
      'AI-assisted data exploration',
      'Data visualization',
      'Exploring visual representations of data',
    ],
  },
]
