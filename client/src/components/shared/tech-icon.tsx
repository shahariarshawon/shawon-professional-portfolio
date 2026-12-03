import {
  Bot,
  Boxes,
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  FileSearch,
  GitBranch,
  Globe,
  HardDrive,
  KeyRound,
  Layers,
  MonitorSmartphone,
  Network,
  Plug,
  Radar,
  Radio,
  Server,
  ShieldCheck,
  Terminal,
  Wrench,
  Workflow,
} from "lucide-react";
import {
  SiApachekafka,
  SiCloudflare,
  SiCplusplus,
  SiCss,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiGit,
  SiGithubactions,
  SiHtml5,
  SiJavascript,
  SiJest,
  SiJsonwebtokens,
  SiLangchain,
  SiLinux,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiPython,
  SiReact,
  SiRedis,
  SiSwagger,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

type TTechIconProps = {
  name: string;
  size?: number;
  className?: string;
};

export function TechIcon({
  name,
  size = 14,
  className = "shrink-0",
}: TTechIconProps) {
  const key = name.trim().toLowerCase();

  if (key === "typescript") {
    return <SiTypescript size={size} className={className} aria-hidden="true" />;
  }
  if (key === "javascript") {
    return <SiJavascript size={size} className={className} aria-hidden="true" />;
  }
  if (key === "python") {
    return <SiPython size={size} className={className} aria-hidden="true" />;
  }
  if (key === "sql") {
    return (
      <Database
        size={size}
        strokeWidth={1.75}
        className={className}
        aria-hidden="true"
      />
    );
  }
  if (key === "c++") {
    return <SiCplusplus size={size} className={className} aria-hidden="true" />;
  }

  if (key === "next.js" || key === "nextjs") {
    return <SiNextdotjs size={size} className={className} aria-hidden="true" />;
  }
  if (key === "react.js" || key === "react") {
    return <SiReact size={size} className={className} aria-hidden="true" />;
  }
  if (key === "tailwind css" || key === "tailwindcss") {
    return (
      <SiTailwindcss size={size} className={className} aria-hidden="true" />
    );
  }
  if (key === "html5") {
    return <SiHtml5 size={size} className={className} aria-hidden="true" />;
  }
  if (key === "css3" || key === "css") {
    return <SiCss size={size} className={className} aria-hidden="true" />;
  }
  if (key === "responsive design") {
    return (
      <MonitorSmartphone
        size={size}
        strokeWidth={1.75}
        className={className}
        aria-hidden="true"
      />
    );
  }
  if (key === "api integration") {
    return (
      <Plug
        size={size}
        strokeWidth={1.75}
        className={className}
        aria-hidden="true"
      />
    );
  }

  if (key === "node.js" || key === "nodejs") {
    return <SiNodedotjs size={size} className={className} aria-hidden="true" />;
  }
  if (key === "nestjs") {
    return <SiNestjs size={size} className={className} aria-hidden="true" />;
  }
  if (key === "express.js" || key === "express") {
    return <SiExpress size={size} className={className} aria-hidden="true" />;
  }
  if (key === "fastapi") {
    return <SiFastapi size={size} className={className} aria-hidden="true" />;
  }
  if (key === "rest apis" || key === "rest api") {
    return (
      <Globe
        size={size}
        strokeWidth={1.75}
        className={className}
        aria-hidden="true"
      />
    );
  }
  if (key === "websockets" || key === "websocket") {
    return (
      <Radio
        size={size}
        strokeWidth={1.75}
        className={className}
        aria-hidden="true"
      />
    );
  }
  if (key === "jwt") {
    return (
      <SiJsonwebtokens size={size} className={className} aria-hidden="true" />
    );
  }
  if (key === "rbac") {
    return (
      <ShieldCheck
        size={size}
        strokeWidth={1.75}
        className={className}
        aria-hidden="true"
      />
    );
  }

  if (key === "postgresql") {
    return <SiPostgresql size={size} className={className} aria-hidden="true" />;
  }
  if (key === "prisma") {
    return <SiPrisma size={size} className={className} aria-hidden="true" />;
  }
  if (key === "redis") {
    return <SiRedis size={size} className={className} aria-hidden="true" />;
  }
  if (key === "kafka" || key === "apache kafka") {
    return (
      <SiApachekafka size={size} className={className} aria-hidden="true" />
    );
  }
  if (key === "mongodb") {
    return <SiMongodb size={size} className={className} aria-hidden="true" />;
  }
  if (key === "mysql") {
    return <SiMysql size={size} className={className} aria-hidden="true" />;
  }
  if (key === "pgvector") {
    return (
      <Boxes
        size={size}
        strokeWidth={1.75}
        className={className}
        aria-hidden="true"
      />
    );
  }

  if (key === "llm gateways" || key === "llm infrastructure") {
    return (
      <Network
        size={size}
        strokeWidth={1.75}
        className={className}
        aria-hidden="true"
      />
    );
  }
  if (key === "llm applications") {
    return (
      <Bot
        size={size}
        strokeWidth={1.75}
        className={className}
        aria-hidden="true"
      />
    );
  }
  if (key === "rag") {
    return (
      <FileSearch
        size={size}
        strokeWidth={1.75}
        className={className}
        aria-hidden="true"
      />
    );
  }
  if (key === "langchain") {
    return <SiLangchain size={size} className={className} aria-hidden="true" />;
  }
  if (key === "vector search") {
    return (
      <Radar
        size={size}
        strokeWidth={1.75}
        className={className}
        aria-hidden="true"
      />
    );
  }

  if (key === "docker") {
    return <SiDocker size={size} className={className} aria-hidden="true" />;
  }
  if (key === "linux") {
    return <SiLinux size={size} className={className} aria-hidden="true" />;
  }
  if (key === "vps" || key === "vps deployment") {
    return (
      <HardDrive
        size={size}
        strokeWidth={1.75}
        className={className}
        aria-hidden="true"
      />
    );
  }
  if (key === "nginx") {
    return <SiNginx size={size} className={className} aria-hidden="true" />;
  }
  if (key === "ci/cd") {
    return (
      <Workflow
        size={size}
        strokeWidth={1.75}
        className={className}
        aria-hidden="true"
      />
    );
  }
  if (key === "github actions") {
    return (
      <SiGithubactions size={size} className={className} aria-hidden="true" />
    );
  }
  if (key === "cloudflare") {
    return <SiCloudflare size={size} className={className} aria-hidden="true" />;
  }

  if (key === "git") {
    return <SiGit size={size} className={className} aria-hidden="true" />;
  }
  if (key === "swagger") {
    return <SiSwagger size={size} className={className} aria-hidden="true" />;
  }
  if (key === "postman") {
    return <SiPostman size={size} className={className} aria-hidden="true" />;
  }
  if (key === "jest") {
    return <SiJest size={size} className={className} aria-hidden="true" />;
  }

  if (key === "authentication") {
    return (
      <KeyRound
        size={size}
        strokeWidth={1.75}
        className={className}
        aria-hidden="true"
      />
    );
  }
  if (key === "workflow automation") {
    return (
      <GitBranch
        size={size}
        strokeWidth={1.75}
        className={className}
        aria-hidden="true"
      />
    );
  }

  return (
    <Terminal
      size={size}
      strokeWidth={1.75}
      className={className}
      aria-hidden="true"
    />
  );
}

export function SkillCategoryIcon({
  category,
  size = 18,
  className = "shrink-0",
}: {
  category: string;
  size?: number;
  className?: string;
}) {
  const key = category.trim().toLowerCase();

  if (key.includes("language")) {
    return (
      <Code2
        size={size}
        strokeWidth={1.65}
        className={className}
        aria-hidden="true"
      />
    );
  }
  if (key.includes("frontend")) {
    return (
      <Layers
        size={size}
        strokeWidth={1.65}
        className={className}
        aria-hidden="true"
      />
    );
  }
  if (key.includes("backend")) {
    return (
      <Server
        size={size}
        strokeWidth={1.65}
        className={className}
        aria-hidden="true"
      />
    );
  }
  if (key.includes("data")) {
    return (
      <Database
        size={size}
        strokeWidth={1.65}
        className={className}
        aria-hidden="true"
      />
    );
  }
  if (key.includes("ai")) {
    return (
      <BrainCircuit
        size={size}
        strokeWidth={1.65}
        className={className}
        aria-hidden="true"
      />
    );
  }
  if (key.includes("devops") || key.includes("cloud")) {
    return (
      <Cloud
        size={size}
        strokeWidth={1.65}
        className={className}
        aria-hidden="true"
      />
    );
  }

  return (
    <Wrench
      size={size}
      strokeWidth={1.65}
      className={className}
      aria-hidden="true"
    />
  );
}
