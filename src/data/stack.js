// usage: daily | regular | past — a self-assessment, edit freely.
export const NAMESPACES = ['all', 'lang', 'framework', 'data', 'infra', 'tooling'];

export const STACK = [
  { name: 'csharp', label: 'C#', ns: 'lang', usage: 'daily' },
  { name: 'java', label: 'Java', ns: 'lang', usage: 'regular' },
  { name: 'python', label: 'Python', ns: 'lang', usage: 'regular' },
  { name: 'javascript', label: 'JavaScript', ns: 'lang', usage: 'regular' },
  { name: 'c', label: 'C', ns: 'lang', usage: 'past' },

  { name: 'aspnet-core', label: 'ASP.NET Core', ns: 'framework', usage: 'daily' },
  { name: 'entity-framework', label: 'Entity Framework', ns: 'framework', usage: 'daily' },
  { name: 'spring-boot', label: 'Spring Boot', ns: 'framework', usage: 'regular' },
  { name: 'hibernate', label: 'Hibernate', ns: 'framework', usage: 'regular' },
  { name: 'nodejs', label: 'Node.js', ns: 'framework', usage: 'regular' },
  { name: 'react', label: 'React', ns: 'framework', usage: 'regular' },
  { name: 'electron', label: 'Electron', ns: 'framework', usage: 'past' },
  { name: 'java-swing', label: 'Swing / JavaFX', ns: 'framework', usage: 'past' },

  { name: 'postgresql', label: 'PostgreSQL', ns: 'data', usage: 'daily' },
  { name: 'aws-rds', label: 'AWS RDS', ns: 'data', usage: 'daily' },
  { name: 'mysql', label: 'MySQL', ns: 'data', usage: 'regular' },
  { name: 'sqlite', label: 'SQLite', ns: 'data', usage: 'past' },

  { name: 'microservices', label: 'Microservices', ns: 'infra', usage: 'daily' },
  { name: 'rest', label: 'REST APIs', ns: 'infra', usage: 'daily' },
  { name: 'harness', label: 'Harness CI/CD', ns: 'infra', usage: 'daily' },
  { name: 'swagger', label: 'Swagger / OpenAPI', ns: 'infra', usage: 'daily' },

  { name: 'git', label: 'Git / GitHub', ns: 'tooling', usage: 'daily' },
  { name: 'postman', label: 'Postman', ns: 'tooling', usage: 'daily' },
  { name: 'jira', label: 'Jira', ns: 'tooling', usage: 'daily' },
  { name: 'maven-gradle', label: 'Maven / Gradle', ns: 'tooling', usage: 'regular' },
  { name: 'vite-webpack', label: 'Vite / Webpack', ns: 'tooling', usage: 'regular' },
];
