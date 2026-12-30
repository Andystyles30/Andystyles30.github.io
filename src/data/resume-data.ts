import type { ResumeData } from "@/lib/types";

export const RESUME_DATA: ResumeData = {
  name: "Andy Styles",
  location: "London, UK",
  locationLink: "https://www.google.com/maps/place/London",
  about: "Full Stack Engineer: C# / .NET, React and Azure",
  summary:
    "Full stack engineer with over 15 years' experience, currently building a B2B purchasing platform used by independent pharmacies across the UK. I led its rewrite from a .NET Framework 4.8 monolith to event-driven .NET services on Azure with a React and TypeScript front end. I work across the whole stack, from SQL Server and APIs to UI, infrastructure and monitoring, and I also manage two direct reports.",
  // Set by the deploy workflow, so there is no need to edit this.
  siteUrl: process.env.SITE_URL || "http://localhost:3000",
  contact: {
    email: "andystyles30@gmail.com",
    tel: "",
    social: [
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/andy-styles-21829463",
        icon: "linkedin",
      },
      {
        name: "GitHub",
        url: "https://github.com/Andystyles30",
        icon: "github",
      },
    ],
  },
  skills: [
    "C#",
    ".NET 10 (.NET Core)",
    ".NET Framework",
    "ASP.NET MVC",
    "Azure Functions",
    "Durable Functions",
    "EF Core",
    "SignalR",
    "React",
    "TypeScript",
    "JavaScript",
    "Redux Toolkit",
    "MUI",
    "Vite",
    "HTML",
    "CSS",
    "SQL Server",
    "T-SQL",
    "MongoDB",
    "Azure",
    "Terraform",
    "Azure DevOps CI/CD",
    "Service Bus",
    "Event Hubs",
    "Event Grid",
    "xUnit",
    "Testcontainers",
    "Vitest",
    "React Testing Library",
    "Application Insights",
    "OpenTelemetry",
    "Grafana",
  ],
  work: [
    {
      company: "Avilab",
      badges: [
        "C#",
        ".NET 10",
        "Azure Functions",
        "SQL Server",
        "EF Core",
        "React",
        "TypeScript",
        "Redux Toolkit",
        "Terraform",
        "Azure DevOps",
      ],
      title: "Development Manager (hands-on full stack engineer)",
      start: "Mar 2021",
      end: null,
      description:
        "Avibuyer is a B2B purchasing platform that independent UK pharmacies use to order from multiple wholesalers. I led its move from a legacy monolith (ASP.NET MVC 5, Razor, jQuery, Windows Services) to cloud-native Azure, and manage two direct reports.",
      highlights: [
        "Built APIs and background services in C# on Azure Functions (.NET 10, isolated worker)",
        "Replaced Windows Service order rule engines with Durable Functions workflows for order placement and bulk processing",
        "Integrated pharmacy (PMR) systems and wholesalers through Service Bus, Event Hubs, Event Grid and SignalR",
        "SQL Server design, stored procedures and query tuning with EF Core, tested with xUnit and Testcontainers",
        "Replaced the Razor and jQuery UI with a React 18 and TypeScript single-page app using Redux Toolkit, MUI and React Hook Form, tested with Vitest, React Testing Library and MSW",
        "Terraform for the whole Azure estate across dev, preprod and production, with CI/CD in Azure DevOps",
        "Monitoring with Application Insights, OpenTelemetry and Grafana",
      ],
    },
    {
      company: "Caytons Cyber Limited",
      badges: [
        "React",
        "Material UI",
        "SQL Server",
        "MongoDB",
        "ColdFusion",
        "Git",
      ],
      title: "Senior Software Developer",
      start: "Feb 2016",
      end: "May 2020",
      description:
        "Developed and supported insurance claims applications in a small agile team, working closely with the product owner.",
    },
    {
      company: "Venntro Media Group",
      badges: ["ColdFusion", "MySQL", "Memcached", "Linux", "Git"],
      title: "Web Developer",
      start: "Sep 2015",
      end: "Feb 2016",
      description:
        "Built and tested features for a white-label dating platform, and helped estimate and plan the team's work.",
    },
    {
      company: "NAK Consulting Services",
      badges: ["SQL Server", "ColdFusion", "jQuery", "OAuth 2", "SOAP"],
      title: "Software Developer",
      start: "Jul 2014",
      end: "Aug 2015",
      description:
        "Enhanced holiday booking software for multiple clients. Integrated third-party web services for customer login and loyalty points, and wrote SQL Server procedures and queries for availability and booking reports.",
    },
    {
      company: "Brandworkz",
      badges: ["SQL Server", "ColdFusion", "jQuery", "FFmpeg", "Gearman"],
      title: "Senior Web Developer",
      start: "Dec 2012",
      end: "Jul 2014",
      description:
        "Developed and supported digital asset management applications, including video transcoding and asset approval integrations. Gathered requirements and wrote specifications for the development team.",
    },
    {
      company: "Claimbase",
      badges: ["SQL Server", "T-SQL", "SSIS", "ColdFusion", "jQuery"],
      title: "Web Application Developer",
      start: "Mar 2007",
      end: "Nov 2012",
      description:
        "Worked across the full project lifecycle, from gathering requirements with users to building validation, workflow and reporting features. Developed stored procedures, triggers and SSIS packages.",
    },
  ],
  // An empty list hides the section. Each project: title, techStack, description, link.
  projects: [],
  education: [
    {
      school: "Tech Returners",
      degree:
        "Project-focused programme for experienced technologists. Built a food waste reduction app in a team with React, Redux, Node, Express, MongoDB and Firebase.",
      start: "Sep 2020",
      end: "Nov 2020",
    },
  ],
};

// Sections appear on the page in this order.
export const SECTION_TITLES = {
  summary: "About",
  skills: "Skills",
  work: "Work Experience",
  projects: "Projects",
  education: "Training",
} satisfies Partial<Record<keyof ResumeData, string>>;
