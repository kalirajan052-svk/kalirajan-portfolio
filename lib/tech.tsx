import type { IconType } from "react-icons";
import {
  SiAngular, SiTypescript, SiPython, SiDjango, SiFastapi, SiDotnet, SiMysql,
  SiGitlab, SiNginx, SiDocker, SiBootstrap, SiHtml5, SiCss,
  SiJavascript, SiPostman, SiSwagger, SiPycharm, SiPydantic, SiSubversion,
  SiWebpack, SiSap, SiLangchain, SiHuggingface, SiOllama, SiPandas, SiNumpy, SiScikitlearn,
} from "react-icons/si";
import {
  TbBrandCSharp, TbBrandVisualStudio, TbApi, TbDatabase, TbHierarchy3, TbBinaryTree, TbPrompt,
  TbSparkles, TbRobot, TbVectorTriangle,
} from "react-icons/tb";
import { DiMsqlServer } from "react-icons/di";
import { VscVscode } from "react-icons/vsc";
import { PiMicrosoftExcelLogo } from "react-icons/pi";
import { FaWindows } from "react-icons/fa6";

export type TechMeta = { label: string; Icon: IconType; color: string };

export const tech: Record<string, TechMeta> = {
  angular: { label: "Angular", Icon: SiAngular, color: "#dd0031" },
  typescript: { label: "TypeScript", Icon: SiTypescript, color: "#3178c6" },
  python: { label: "Python", Icon: SiPython, color: "#3776ab" },
  django: { label: "Django", Icon: SiDjango, color: "#44b78b" },
  fastapi: { label: "FastAPI", Icon: SiFastapi, color: "#009688" },
  dotnet: { label: ".NET", Icon: SiDotnet, color: "#8a5cf6" },
  csharp: { label: "C#", Icon: TbBrandCSharp, color: "#a179dc" },
  mysql: { label: "MySQL", Icon: SiMysql, color: "#4479a1" },
  mssql: { label: "SQL Server", Icon: DiMsqlServer, color: "#cc2927" },
  oracle: { label: "Oracle", Icon: TbDatabase, color: "#f80000" },
  gitlab: { label: "GitLab CI/CD", Icon: SiGitlab, color: "#fc6d26" },
  docker: { label: "Docker", Icon: SiDocker, color: "#2496ed" },
  nginx: { label: "Nginx", Icon: SiNginx, color: "#22b14c" },
  bootstrap: { label: "Bootstrap", Icon: SiBootstrap, color: "#7952b3" },
  html: { label: "HTML5", Icon: SiHtml5, color: "#e34f26" },
  css: { label: "CSS3", Icon: SiCss, color: "#1572b6" },
  javascript: { label: "JavaScript", Icon: SiJavascript, color: "#f7df1e" },
  postman: { label: "Postman", Icon: SiPostman, color: "#ff6c37" },
  swagger: { label: "Swagger", Icon: SiSwagger, color: "#85ea2d" },
  pycharm: { label: "PyCharm", Icon: SiPycharm, color: "#21d789" },
  langchain: { label: "LangChain", Icon: SiLangchain, color: "#1c9e8a" },
  langgraph: { label: "LangGraph", Icon: TbBinaryTree, color: "#f59e0b" },
  rag: { label: "RAG", Icon: TbVectorTriangle, color: "#fbbf24" },
  prompt: { label: "Prompt Eng.", Icon: TbPrompt, color: "#facc15" },
  llm: { label: "LLM APIs", Icon: TbSparkles, color: "#fcd34d" },
  agent: { label: "AI Agents", Icon: TbRobot, color: "#fb923c" },
  huggingface: { label: "Hugging Face", Icon: SiHuggingface, color: "#ffd21e" },
  ollama: { label: "Ollama", Icon: SiOllama, color: "#e5e7eb" },
  pandas: { label: "Pandas", Icon: SiPandas, color: "#8a7cf0" },
  numpy: { label: "NumPy", Icon: SiNumpy, color: "#4dabcf" },
  sklearn: { label: "scikit-learn", Icon: SiScikitlearn, color: "#f7931e" },
  pydantic: { label: "Pydantic", Icon: SiPydantic, color: "#e92063" },
  svn: { label: "SVN", Icon: SiSubversion, color: "#809cc9" },
  webpack: { label: "Module Federation", Icon: SiWebpack, color: "#8dd6f9" },
  sap: { label: "Crystal Reports", Icon: SiSap, color: "#0faaff" },
  vscode: { label: "VS Code", Icon: VscVscode, color: "#007acc" },
  visualstudio: { label: "Visual Studio", Icon: TbBrandVisualStudio, color: "#a46ee8" },
  excel: { label: "Excel MIS", Icon: PiMicrosoftExcelLogo, color: "#21a366" },
  windows: { label: "IIS", Icon: FaWindows, color: "#00a4ef" },
  api: { label: "REST API", Icon: TbApi, color: "#fbbf24" },
  micro: { label: "Microservices", Icon: TbHierarchy3, color: "#fb923c" },
};

export function getTech(key: string): TechMeta {
  return tech[key] ?? { label: key, Icon: TbApi, color: "#fbbf24" };
}
