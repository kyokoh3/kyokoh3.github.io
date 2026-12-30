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
 * statusLabel?: string,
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
 * showMediaPlaceholder?: boolean,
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
    details: {
      overview: 'This AdventureWorks-based dashboard project combines data modeling, DAX calculations, and visual design. The work also included stakeholder-oriented planning and an AI-assisted development process using Copilot.',
      objectives: [
        'Organize AdventureWorks data and relationships to support analysis.',
        'Create analytical measures with DAX and present the results in Power BI.',
        'Use dashboard wireframes and a stakeholder brief to guide visualization choices.',
        'Explore Copilot as part of an AI-assisted development workflow.',
      ],
      architecture: [
        {
          title: 'Data model and measures',
          description: 'The report uses an AdventureWorks data model with relationships and DAX measures as the analytical foundation. A clear model helps keep calculations and report visuals connected to the same definitions.',
        },
        {
          title: 'Dashboard and stakeholder context',
          description: 'Dashboard wireframes and a stakeholder brief connect the analysis to intended users and questions. This planning helps make visual choices more purposeful and easier to explain.',
        },
      ],
      implementation: [
        {
          title: 'Analysis and visualization',
          description: 'The project work centers on shaping an AdventureWorks report, defining DAX measures, and arranging dashboard visuals to communicate analytical information.',
        },
        {
          title: 'AI-assisted development',
          description: 'Copilot was part of the development process, with an AI evaluation log included among the submitted project materials. This provides a basis for reflecting on where AI assistance fits into a data and visualization workflow.',
        },
      ],
      transferableSkills: [
        'Translating stakeholder questions into report and visualization requirements.',
        'Connecting data relationships and measures to dashboard outputs.',
        'Explaining analytical choices through a brief and wireframes.',
        'Evaluating AI assistance as part of a development workflow.',
      ],
    },
  },
  {
    id: 'comp3679-assignment-4',
    title: 'Sales Data Pipeline with Azure Data Factory',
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
    details: {
      overview: 'This Azure Data Factory project explores a cloud data pipeline that extracts sales data, applies transformations and aggregations, and exports the resulting data. It brings together Azure SQL Database, Azure Blob Storage, and visual data-flow configuration.',
      objectives: [
        'Connect sales and product data for downstream analysis.',
        'Apply joins, selection, filtering, calculated values, aggregation, and sorting in a data flow.',
        'Configure cloud data integration between Azure data services.',
      ],
      architecture: [
        {
          title: 'Data flow',
          description: 'The documented flow combines sales-order and product information through joins, then applies selection, filtering, estimated-profit calculation, aggregation, and sorting before sending data to a sink. Breaking a pipeline into visible transformations makes each data-shaping step easier to reason about.',
        },
        {
          title: 'Cloud data services',
          description: 'Azure SQL Database and Azure Blob Storage are part of the project’s technology set. Connecting managed data services through a pipeline demonstrates a pattern for moving and preparing data across cloud storage and database systems.',
        },
      ],
      implementation: [
        {
          title: 'Transforming sales data',
          description: 'The data-flow configuration includes joins across sales and product data, a filter, a derived estimated-profit value, an aggregation, and a sort before export. These steps illustrate how raw records can be shaped into a more focused analytical output.',
          points: ['Join', 'Filter', 'Derived column', 'Aggregate', 'Sort', 'Sink'],
        },
        {
          title: 'Cloud integration concepts',
          description: 'The project uses Azure Data Factory with Azure SQL Database and Azure Blob Storage to explore pipeline connectivity and data movement. The showcase describes the configured work and does not claim ongoing cloud resources or production deployment.',
        },
      ],
      transferableSkills: [
        'Breaking a data transformation into clear, reviewable stages.',
        'Using joins and filters to shape data for analysis.',
        'Applying calculated columns and aggregations in a pipeline.',
        'Understanding how cloud database and storage services fit into data integration.',
      ],
    },
  },
  {
    id: 'comp3679-optional-bonus-data-formulator',
    // title: 'Optional Bonus Assignment: Data Formulator',
    title: 'TICKIT Commission Analysis with Data Formulator',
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
    details: {
      overview: 'This project used Microsoft Data Formulator to explore commission by event category from the TICKIT dataset. The work combined data preparation, table relationships, date filtering, AI-assisted chart generation, and an independent analysis workflow.',
      objectives: [
        'Prepare the TICKIT source tables for analysis and check their structure.',
        'Connect sales, date, event, and category data using the relevant relationships.',
        'Use a clear analysis question and date range to guide an AI-assisted visualization.',
        'Compare the generated analysis with an independent Python-based calculation.',
      ],
      architecture: [
        {
          title: 'Relational data context',
          description: 'The analysis connects SALES to DATE and EVENT, then EVENT to CATEGORY. Selecting the sales date distinguishes the transaction date from the scheduled event date, which matters when defining a time-based business question.',
        },
        {
          title: 'Analysis workflow',
          description: 'Prepared TICKIT tables were uploaded to Data Formulator and used to create a commission-by-category chart for a specified sales period. An independent Python workflow provided a way to compare the AI-assisted analysis with a separate calculation.',
        },
      ],
      implementation: [
        {
          title: 'Preparing the source tables',
          description: 'The source data arrived as pipe-delimited and tab-delimited text files. A Python CSV workflow in Jupyter converted the four tables to CSV, skipped an empty SALES row, and checked expected column and record counts.',
        },
        {
          title: 'Defining the analysis',
          description: 'The analysis linked SALES.dateid to DATE.dateid to filter transactions by sale date, then connected sales through events to categories. Data Formulator was prompted to inspect the tables and generate a category-level commission visualization for July 1 through September 30, 2008.',
        },
        {
          title: 'Independent comparison',
          description: 'The documented follow-up used pandas to check key and relationship integrity, apply the same date range, and calculate category commission totals for comparison. This demonstrates a useful practice: review AI-assisted analysis against an independent method.',
        },
      ],
      transferableSkills: [
        'Preparing heterogeneous source files for analysis.',
        'Reasoning about table relationships and choosing the correct date field.',
        'Turning a business question into a specific visualization prompt.',
        'Checking AI-assisted analytical output with an independent calculation.',
      ],
    },
  },
  {
    id: 'comp4016-assignment-3',
    title: 'Networking and Persistence',
    category: 'Cloud & DevOps',
    areaOfFocus: 'DevOps & Kubernetes',
    technologies: ['DevOps', 'Kubernetes', 'Java', 'Spring Boot', 'Docker', 'REST API'],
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
      showMediaPlaceholder: true,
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
  {
    id: 'python-tkinter-openai-tts',
    title: 'Python + Tkinter + OpenAI TTS Application',
    category: 'AI Applications',
    areaOfFocus: 'AI/ML Application Development',
    technologies: ['Python', 'TTS', 'Tkinter'],
    status: 'In Progress',
    statusLabel: 'Coming Soon',
    description: 'An in-progress application project centered on Python, Tkinter, and OpenAI text-to-speech.',
  },
]
