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
 * term?: string,
 * assignment?: string,
 * areaOfFocus?: string,
 * description: string,
 * focus?: string[],
 * deliverables?: string[],
 * image?: string,
 * youtubeUrl?: string,
 * githubUrl?: string,
 * detailsUrl?: string,
 * details?: {
 * overview: string,
 * objectives: string[],
 * architecture: Array<{ title: string, description: string }>,
 * implementation: Array<{ title: string, description: string, points?: string[] }>,
 * deployment: Array<{ title: string, description: string }>,
 * transferableSkills: string[],
 * privateSourceNotice?: string,
 * },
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
  {
    id: 'comp4016-assignment-3',
    title: 'Networking and Persistence',
    category: 'Cloud & DevOps',
    areaOfFocus: 'DevOps & Kubernetes',
    technologies: ['Java 17', 'Spring Boot', 'Maven', 'Docker', 'Kubernetes', 'Minikube', 'YAML', 'REST APIs'],
    status: 'Completed',
    course: 'COMP4016',
    term: 'Fall 2024',
    assignment: 'Assignment 3',
    description: 'A technical learning project exploring a Java/Spring Boot application packaged with Docker and configured for Kubernetes, with a focus on networking, persistent storage, application health, and resource-based scaling.',
    focus: [
      'REST endpoint design',
      'Application state and persistent storage',
      'Containerization and deployment configuration',
      'Kubernetes networking and workloads',
      'Readiness checks and CPU-based scaling concepts',
    ],
    details: {
      overview: 'This project brought application development and infrastructure concepts together. A small Spring Boot service provides routes for saving and retrieving a string, reporting application health, and creating a CPU-intensive workload. Docker and Kubernetes configuration connect that service to container networking, persistent storage, readiness checks, and resource-based scaling concepts.',
      objectives: [
        'Build a Java/Spring Boot service with REST endpoints for application data, health, and a controlled CPU workload.',
        'Package the application as a Docker image and describe how it runs in a Kubernetes environment.',
        'Apply Kubernetes networking, persistent volume claims, readiness checks, and horizontal autoscaling configuration.',
      ],
      architecture: [
        {
          title: 'Application service',
          description: 'The Spring Boot application is configured for port 8080 and provides the service routes described below. Keeping application behavior behind a service boundary makes it possible to package and route the workload independently of its runtime environment.',
        },
        {
          title: 'Networking',
          description: 'The Kubernetes configuration defines a LoadBalancer Service mapping port 30000 to the application on port 8080. Additional isAlive resources and services are configured around port 30010. Services provide stable network entry points while Pods can be replaced or rescheduled.',
        },
        {
          title: 'Persistent application state',
          description: 'The application file path is /data/savedString.txt. The StatefulSet includes a volume claim template requesting 1 GiB and mounts the volume at /data. Separating data from a container’s writable layer is a core pattern for retaining application state across Pod replacement.',
        },
        {
          title: 'Health and scaling concepts',
          description: 'An exec readiness probe is configured to request the /isAlive route. The HPA targets the StatefulSet with a minimum of one replica, a maximum of five, and a 30% average CPU utilization target. Metrics Server resources are included in the Kubernetes configuration. These settings illustrate how health signals and resource metrics can inform workload management; this showcase does not claim those behaviors were verified at runtime.',
        },
      ],
      implementation: [
        {
          title: 'Saving and retrieving application state',
          description: 'The service accepts a string through a POST route and writes its data to /data/savedString.txt. A GET route reads that file and returns a not-found response when the file does not exist. This connects REST request handling to file-backed state and to the mounted storage path.',
          points: ['POST /saveString', 'GET /getString'],
        },
        {
          title: 'Health and workload endpoints',
          description: 'A health route returns a simple true response for the configured readiness check. A separate route starts worker threads that perform CPU-intensive work for about three minutes, providing a way to study CPU workload configuration. No autoscaling result or performance measurement is claimed here.',
          points: ['GET /isAlive', 'GET /busywait'],
        },
        {
          title: 'Infrastructure as configuration',
          description: 'The Kubernetes resources are expressed in YAML, making workload, networking, storage, probes, and autoscaling settings reviewable and repeatable. This is useful when teams need deployments that can be versioned and recreated consistently.',
        },
      ],
      deployment: [
        {
          title: 'Docker containerization',
          description: 'The Dockerfile uses an OpenJDK 17 base image, copies the Maven-built application JAR into the image, and exposes port 8080. Containerizing an application helps keep its runtime package consistent as it moves between development and deployment environments.',
        },
        {
          title: 'Kubernetes workloads and storage',
          description: 'The manifests configure the kyokoh3 namespace, a main StatefulSet, a separate isAlive Deployment, Services, and a persistent volume claim template. Stateful workloads and persistent volumes are useful when application data needs a lifecycle distinct from an individual container or Pod.',
        },
        {
          title: 'Readiness and CPU-based scaling',
          description: 'The StatefulSet configuration includes an exec readiness probe, and an HPA is configured for one to five replicas with a 30% average CPU utilization target. Metrics Server resources are included. These are deployment settings for studying health-aware routing and resource-based scaling, not reported runtime results.',
        },
        {
          title: 'Local cluster workflow',
          description: 'The project workflow describes using Minikube and kubectl to apply the Kubernetes component and application manifests. A local cluster provides a hands-on environment for exploring how containerized services, networking, storage, and workload controllers fit together.',
        },
      ],
      transferableSkills: [
        'Designing REST routes and handling request and response data.',
        'Connecting application state to persistent storage configuration.',
        'Building container images and understanding container ports.',
        'Reading and writing YAML-based Kubernetes workload and networking configuration.',
        'Understanding readiness checks and resource-based scaling as deployment concepts.',
      ],
      privateSourceNotice: 'Source code is available to prospective employers and recruiters upon invitation. The associated assignment repository is private for academic-integrity reasons.',
    },
  },
]
