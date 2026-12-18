import type { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'borderguard-ai',
    name: 'BorderGuard AI',
    category: 'Artificial Intelligence • Computer Vision • Intelligent Surveillance',
    tagline: 'Transforming Existing CCTV Infrastructure into Intelligent Security Monitoring.',
    subtitle: 'Intelligent Border Surveillance & Security Monitoring System',
    attribution: 'Designed and developed by GLAdiators Coders.',
    description:
      'BorderGuard AI is an AI-powered surveillance platform designed to transform existing CCTV infrastructure into an intelligent, proactive security monitoring system without requiring a complete hardware replacement.',
    problemStatement: {
      summary:
        'Traditional surveillance systems rely heavily on human operators to continuously monitor multiple CCTV feeds. In large and sensitive areas, particularly international borders, conventional systems often lack the intelligence required to automatically identify important events and support timely human decisions.',
      challenges: [
        {
          id: 'human-fatigue',
          title: 'Human Fatigue',
          description:
            'Continuous multi-feed monitoring over extended shifts degrades operator attention and response readiness.',
          icon: 'EyeOff',
        },
        {
          id: 'missed-incidents',
          title: 'Missed Security Incidents',
          description:
            'Critical anomalies across simultaneous camera streams can go unnoticed during peak activity or blind-spot shifts.',
          icon: 'AlertTriangle',
        },
        {
          id: 'delayed-detection',
          title: 'Delayed Detection',
          description:
            'Reactive workflows surface incidents only after manual review rather than providing timely operational alerts.',
          icon: 'Clock',
        },
        {
          id: 'inefficient-monitoring',
          title: 'Inefficient Manual Monitoring',
          description:
            'Operators spend substantial time watching static or low-activity feeds instead of focusing on priority events.',
          icon: 'MonitorX',
        },
        {
          id: 'footage-review',
          title: 'Difficulty Reviewing Footage',
          description:
            'Searching through hours of unstructured video archives slows down post-incident investigation and triage.',
          icon: 'Film',
        },
        {
          id: 'limited-analysis',
          title: 'Limited Automated Event Analysis',
          description:
            'Legacy CCTV setups capture raw video without automated object, activity or contextual event insights.',
          icon: 'ScanSearch',
        },
      ],
    },
    solution: {
      summary:
        'The platform is designed to analyze live and recorded video footage, identify potentially significant security events, generate alerts and associate observations with supporting visual evidence—working seamlessly alongside existing CCTV infrastructure.',
      humanInTheLoopNote:
        'BorderGuard AI is strictly a human-in-the-loop decision-support platform. AI models assist security personnel with structured observations and prioritized alerts while preserving full human authority over final decisions and responses.',
      objectives: [
        'Reduce manual monitoring efforts.',
        'Minimize missed incidents.',
        'Improve situational awareness.',
        'Support efficient incident investigation.',
        'Assist security personnel with timely information.',
        'Maintain human control over final decisions.',
      ],
    },
    features: [
      {
        id: 'realtime-cctv',
        number: '01',
        title: 'Real-Time CCTV Monitoring',
        description:
          'Connects compatible surveillance cameras to a unified monitoring dashboard, allowing operators to review live video and important events.',
        icon: 'Cctv',
        status: 'configurable',
        statusLabel: 'Current & Planned Scope',
      },
      {
        id: 'object-detection',
        number: '02',
        title: 'AI-Powered Object Detection',
        description:
          'Uses artificial intelligence to identify supported object categories in surveillance footage and provide observations for further analysis.',
        icon: 'Scan',
        status: 'configurable',
        statusLabel: 'Current & Planned Scope',
      },
      {
        id: 'activity-analysis',
        number: '03',
        title: 'Suspicious Activity & Event Analysis',
        description:
          'Uses activity recognition and temporal analysis to identify potentially significant events, including supported fall, altercation and stationary-object patterns.',
        icon: 'Activity',
        status: 'configurable',
        statusLabel: 'Current & Planned Scope',
      },
      {
        id: 'intelligent-alerts',
        number: '04',
        title: 'Intelligent Alerts',
        description:
          'Generates prioritized alerts for human review with duplicate-alert management and detection-confidence handling.',
        icon: 'BellRing',
        status: 'configurable',
        statusLabel: 'Current & Planned Scope',
      },
      {
        id: 'evidence-management',
        number: '05',
        title: 'Secure Evidence Management',
        description:
          'Associates detections with relevant observations, snapshots and supporting evidence, with encryption, integrity checks and auditability as part of the system design.',
        icon: 'ShieldCheck',
        status: 'configurable',
        statusLabel: 'Current & Planned Scope',
      },
      {
        id: 'ai-incident-reports',
        number: '06',
        title: 'AI-Assisted Incident Reports',
        description:
          'Uses Groq-powered language models to generate understandable event descriptions and briefings, with fallback reporting when the LLM is unavailable.',
        icon: 'FileText',
        status: 'configurable',
        statusLabel: 'Current & Planned Scope',
      },
    ],
    technologies: [
      {
        id: 'frontend-core',
        layer: 'Frontend',
        name: 'React.js, TypeScript, Vite',
        category: 'Frontend & UI',
        purpose: 'Interactive surveillance dashboard',
        details:
          'Type-safe single-page command interface built for low-latency operator workflows and modular panel composition.',
        icon: 'LayoutDashboard',
        status: 'current',
      },
      {
        id: 'ui-styling',
        layer: 'UI & Styling',
        name: 'Tailwind CSS',
        category: 'Frontend & UI',
        purpose: 'Responsive control-room interface',
        details:
          'Utility-driven design system delivering clear visual hierarchy across desktop control rooms and tablet monitors.',
        icon: 'Palette',
        status: 'current',
      },
      {
        id: 'backend-api',
        layer: 'Backend',
        name: 'Python, FastAPI',
        category: 'Backend & Data',
        purpose: 'APIs and system operations',
        details:
          'High-throughput asynchronous REST and streaming endpoints orchestrating inference pipelines and alert workflows.',
        icon: 'Server',
        status: 'current',
      },
      {
        id: 'prod-db',
        layer: 'Production Database',
        name: 'Supabase PostgreSQL',
        category: 'Backend & Data',
        purpose: 'Persistent data storage',
        details:
          'Managed relational storage planned for multi-camera telemetry, incident logs, user roles and audit records.',
        icon: 'Database',
        status: 'planned',
      },
      {
        id: 'local-db',
        layer: 'Local Database',
        name: 'SQLite',
        category: 'Backend & Data',
        purpose: 'Local development and testing',
        details:
          'Lightweight embedded relational database enabling rapid local setup and deterministic integration testing.',
        icon: 'HardDrive',
        status: 'current',
      },
      {
        id: 'orm',
        layer: 'ORM',
        name: 'SQLAlchemy',
        category: 'Backend & Data',
        purpose: 'Database models and queries',
        details:
          'Unified schema modeling and query abstraction bridging local SQLite workflows and production PostgreSQL.',
        icon: 'Layers',
        status: 'current',
      },
      {
        id: 'object-detection',
        layer: 'Object Detection',
        name: 'YOLOv8, ONNX Runtime',
        category: 'AI & Vision',
        purpose: 'AI-based object detection',
        details:
          'Optimized neural object detection executed via ONNX Runtime for accelerated frame-level inference.',
        icon: 'Cpu',
        status: 'current',
      },
      {
        id: 'computer-vision',
        layer: 'Computer Vision',
        name: 'OpenCV',
        category: 'AI & Vision',
        purpose: 'Frame processing and image enhancement',
        details:
          'Handles frame extraction, resizing, normalization, region overlays and visual snapshot preparation.',
        icon: 'Aperture',
        status: 'current',
      },
      {
        id: 'activity-recognition',
        layer: 'Activity Recognition',
        name: 'R3D-18',
        category: 'AI & Vision',
        purpose: 'Video-based activity analysis',
        details:
          '3D spatiotemporal convolutional architecture evaluating multi-frame sequences for supported activity patterns.',
        icon: 'Radar',
        status: 'planned',
      },
      {
        id: 'video-processing',
        layer: 'Video Processing',
        name: 'FFmpeg',
        category: 'AI & Vision',
        purpose: 'Video decoding and stream handling',
        details:
          'Ingests, decodes and transcodes RTSP streams and recorded surveillance clips into analyzable frame buffers.',
        icon: 'Video',
        status: 'current',
      },
      {
        id: 'live-communication',
        layer: 'Live Communication',
        name: 'WebSockets',
        category: 'Security & Comms',
        purpose: 'Real-time alerts and updates',
        details:
          'Bi-directional socket channels pushing prioritized event notifications and status updates to active operators.',
        icon: 'Radio',
        status: 'current',
      },
      {
        id: 'llm-integration',
        layer: 'LLM Integration',
        name: 'Groq API, GPT-OSS-20B',
        category: 'AI & Vision',
        purpose: 'AI-generated descriptions and reports',
        details:
          'Synthesizes structured incident briefings from detection metadata with deterministic template fallback when offline.',
        icon: 'Sparkles',
        status: 'current',
      },
      {
        id: 'authentication',
        layer: 'Authentication',
        name: 'JWT, RBAC',
        category: 'Security & Comms',
        purpose: 'Authentication and access control',
        details:
          'Token-based session verification paired with role-based permissions for operators, supervisors and auditors.',
        icon: 'KeyRound',
        status: 'planned',
      },
      {
        id: 'evidence-security',
        layer: 'Evidence Security',
        name: 'AES-256-GCM, SHA-256',
        category: 'Security & Comms',
        purpose: 'Encryption and integrity checks',
        details:
          'Confidentiality and tamper-verification design for stored incident snapshots, metadata and audit trails.',
        icon: 'Lock',
        status: 'planned',
      },
      {
        id: 'testing-stack',
        layer: 'Testing',
        name: 'Python unit tests, frontend tests, Playwright',
        category: 'Testing & QA',
        purpose: 'Automated reliability verification',
        details:
          'Layered verification covering backend API logic, UI components and end-to-end operator workflows.',
        icon: 'FlaskConical',
        status: 'current',
      },
    ],
    architecture: [
      {
        id: 'video-sources',
        step: '01',
        title: 'Video Sources',
        subtitle: 'Live & Recorded Feeds',
        details: 'Compatible CCTV cameras, RTSP streams and archived footage ingested via FFmpeg.',
        icon: 'Camera',
      },
      {
        id: 'ai-analysis',
        step: '02',
        title: 'AI Video Analysis',
        subtitle: 'Detection & Recognition',
        details:
          'OpenCV preprocessing paired with YOLOv8 / ONNX Runtime and R3D-18 activity models.',
        icon: 'BrainCircuit',
      },
      {
        id: 'event-evaluation',
        step: '03',
        title: 'Event Evaluation',
        subtitle: 'Confidence & Deduplication',
        details: 'Temporal filtering, confidence thresholding and duplicate-alert suppression.',
        icon: 'SlidersHorizontal',
      },
      {
        id: 'alerts-evidence',
        step: '04',
        title: 'Alerts, Evidence and Reports',
        subtitle: 'Real-Time Briefing & Audit',
        details:
          'WebSocket alerts, integrity-checked snapshots and Groq-assisted incident summaries.',
        icon: 'FileCheck2',
      },
      {
        id: 'human-review',
        step: '05',
        title: 'Human Operator Review',
        subtitle: 'Human-in-the-Loop Control',
        details:
          'Security personnel inspect evidence, verify context and make final operational decisions.',
        icon: 'UserCheck',
      },
    ],
    applications: [
      {
        id: 'international-borders',
        title: 'International Borders',
        purpose: 'Support border monitoring and incident review',
        icon: 'Globe2',
      },
      {
        id: 'defence-military',
        title: 'Defence & Military Facilities',
        purpose: 'Support monitoring of restricted areas',
        icon: 'ShieldAlert',
      },
      {
        id: 'airports-seaports',
        title: 'Airports & Seaports',
        purpose: 'Security monitoring and incident awareness',
        icon: 'PlaneTakeoff',
      },
      {
        id: 'critical-infrastructure',
        title: 'Critical Infrastructure',
        purpose: 'Support monitoring of sensitive facilities',
        icon: 'Landmark',
      },
      {
        id: 'industrial-commercial',
        title: 'Industrial & Commercial Facilities',
        purpose: 'Perimeter monitoring and access-related observations',
        icon: 'Factory',
      },
      {
        id: 'public-safety',
        title: 'Public Safety Infrastructure',
        purpose: 'Assist security teams in reviewing unusual events',
        icon: 'Building2',
      },
    ],
    screenshots: [],
    repositoryUrl: 'https://github.com/AnandRawat11/borderGuard-AI',
    demoUrl: 'https://borderguard-ai-omega.vercel.app/',
    contributors: ['prateek-tiwari', 'devansh-maheshwari', 'anand-rawat'],
    implementationStatus: 'Active Prototype — Current & Planned Architecture',
    featured: true,
  },
];

export const featuredProject = projects.find((project) => project.featured) ?? projects[0];
