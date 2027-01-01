// Courses: multi-day programmes that sit behind one event. The event itself (title, seats, registration) lives in
// src/data/site.mjs / the admin; this file adds the day-by-day curriculum and links the days to calendar dates.
// Keyed by the event id, so a course page and its event card always match.
import { calendarDays } from './calendar.mjs';

export const courses = {
  'cloud-bootcamp': {
    title: 'Cloud 101: Zero to Hero',
    lead: 'Eight daily sessions that take you from "what is the cloud?" to deploying a real backend on Google Cloud and Firebase. Built for beginners, useful for everyone.',
    track: 'cloud',            // dates come from calendarDays.cloud, in order: Day 1 = first date, and so on
    venue: 'Bootcamp Room #2, VDC',
    sessionLength: '2 hours',
    days: [
      { title: 'Digital Transformation & Cloud Fundamentals', blocks: [
        { h: 'Cloud computing basics', items: ['On-premises vs. cloud computing', 'How does the cloud work?', 'Deployment models: public, private, hybrid and multicloud'] },
        { h: 'Business value of cloud', items: ['Why migrate to the cloud? Agility, scalability and total cost of ownership', 'Financial models: CapEx vs. OpEx, plus cloud pricing and billing basics'] },
        { h: 'Global infrastructure & core concepts', items: ['Regions, zones and edge locations (including Edge/CDN)', 'Bandwidth vs. latency', 'Real-world applications of cloud'] },
        { h: 'Cloud service models & ecosystem', items: ['The Shared Responsibility Model', 'IaaS, PaaS and SaaS, plus serverless/FaaS', 'Cloud career paths, certifications and local relevance: Google\'s cloud infrastructure and data-centre footprint in India'] }
      ] },
      { title: 'Data & Storage Solutions', blocks: [
        { h: 'Data types & modernization', items: ['Structured, semi-structured and unstructured data', 'Storage paradigms: databases, data warehouses and data lakes'] },
        { h: 'Database fundamentals', items: ['Relational (SQL) vs. non-relational (NoSQL)', 'Cloud SQL and Cloud Spanner vs. Cloud Firestore and Bigtable'] },
        { h: 'Object & file storage', items: ['Cloud Storage: buckets and storage classes (Standard, Nearline, Coldline, Archive)'] }
      ] },
      { title: 'Compute, Migration & Data Analytics', blocks: [
        { h: 'Cloud migration & modernization', items: ['Migration strategies: lift-and-shift, improve-and-move, rip-and-replace'] },
        { h: 'Compute options', items: ['Virtual machines (Compute Engine)', 'Containers (Cloud Run)', 'Orchestration and Kubernetes (Google Kubernetes Engine, GKE)', 'Serverless computing (Cloud Run functions)'] },
        { h: 'Application integration & analytics', items: ['APIs and Apigee (API management)', 'Event-driven messaging with Pub/Sub', 'Data analytics and BI: BigQuery and Looker'] }
      ] },
      { title: 'Security, Operations & Networking Basics', blocks: [
        { h: 'Cloud security & trust', items: ['Core cybersecurity concepts: the CIA triad, Zero Trust, encryption at rest and in transit', 'Identity & Access Management (IAM) and the principle of least privilege', 'Data-centre security, compliance and reliability: SLAs, high availability, disaster recovery', 'The Google Cloud Adoption Framework'] },
        { h: 'Networking essentials', online: true, items: ['How the internet works: IP addresses, MAC addresses, ports, domains, DNS and URLs', 'VPC (Virtual Private Cloud) basics and local environment setup'] }
      ] },
      { title: 'Backend Development & Serverless Architecture', blocks: [
        { h: 'Backend fundamentals', items: ['What is a backend?', 'Client-server architecture and what a backend actually does', 'RESTful API design principles'] },
        { h: 'Serverless backend development', items: ['What is serverless? Types of serverless architecture: FaaS vs. BaaS', 'Building a backend API with Node.js and Express, adapted for serverless deployment'] },
        { h: 'Database integration', items: ['Connecting to Cloud Firestore and performing CRUD operations'] }
      ] },
      { title: 'Relational Databases, ORMs & API Security', blocks: [
        { h: 'Local SQL & ORM workflow', items: ['Running a SQL database (PostgreSQL or MySQL) locally', 'Prisma ORM: schema modelling, migrations and querying', 'Writing Express routes and handlers integrated with Prisma'] },
        { h: 'HTTP mechanics & middleware', items: ['The request/response lifecycle', 'Express middleware, HTTP headers, cookies and CORS'] },
        { h: 'Authentication & API security', items: ['Securing endpoints: JWT (JSON Web Tokens), password hashing and environment variables'] }
      ] },
      { title: 'Cloud Deployment & the Firebase Ecosystem', blocks: [
        { h: 'The Firebase suite', items: ['Firebase Authentication: social logins and email/password', 'Firebase Hosting: deploying frontend and static assets, with SSL', 'Cloud Storage for Firebase: handling user file uploads', 'Cloud Functions for Firebase: deploying backend logic'] },
        { h: 'Release management & access', items: ['Firebase A/B Testing and Remote Config', 'IAM roles and permissions for production environments'] }
      ] },
      { title: 'Observability, DevOps & Real-World Architecture', blocks: [
        { h: 'Monitoring & operations', items: ['Traffic monitoring, analytics, Cloud Logging and Cloud Monitoring', 'Debugging distributed cloud applications'] },
        { h: 'DevOps & Infrastructure as Code', items: ['CI/CD pipelines overview', 'Terraform: provisioning cloud infrastructure with code', 'The open-source observability stack: Prometheus (metrics) and Grafana (dashboards)'] },
        { h: 'Capstone: real-world use cases', items: ['End-to-end architecture walkthroughs combining GCP and Firebase'] }
      ] }
    ]
  }
};

// The calendar date (YYYY-MM-DD) of each day of a course, taken from its track on the academic calendar.
export const courseDates = (id) => (calendarDays[courses[id].track] || []).slice(0, courses[id].days.length);

// Page path of a course's curriculum page.
export const coursePage = (id) => `course-${id}.html`;
