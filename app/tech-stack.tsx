"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { FaAws } from "react-icons/fa6";
import { RiOpenaiFill } from "react-icons/ri";
import { VscVscode } from "react-icons/vsc";
import {
  SiClaude,
  SiConvex,
  SiDigitalocean,
  SiEthers,
  SiExpress,
  SiGit,
  SiGithub,
  SiGoogleanalytics,
  SiGooglegemini,
  SiGoogletagmanager,
  SiJavascript,
  SiJsonwebtokens,
  SiMake,
  SiMeta,
  SiMongodb,
  SiMongoose,
  SiN8N,
  SiNeon,
  SiNetlify,
  SiNextdotjs,
  SiNodedotjs,
  SiNpm,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiReact,
  SiRedux,
  SiRender,
  SiShadcnui,
  SiSolidity,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVitest,
  SiWalletconnect,
  SiYarn,
  SiZapier,
} from "react-icons/si";

function HardhatLogo() {
  return <Image src="/images/tools/hardhat.svg" alt="" width={20} height={20} />;
}

const groups = [
  {
    category: "Languages and frontend",
    tools: [
      { name: "JavaScript (ES6+)", Icon: SiJavascript, color: "#f7df1e" },
      { name: "TypeScript", Icon: SiTypescript, color: "#3178c6" },
      { name: "React", Icon: SiReact, color: "#61dafb" },
      { name: "Next.js", Icon: SiNextdotjs, color: "#e9edf1" },
      { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#38bdf8" },
      { name: "shadcn/ui", Icon: SiShadcnui, color: "#eeeeee" },
      { name: "Redux", Icon: SiRedux, color: "#ab84ed" },
    ],
  },
  {
    category: "Backend and APIs",
    tools: [
      { name: "Node.js", Icon: SiNodedotjs, color: "#83cd29" },
      { name: "Express.js", Icon: SiExpress, color: "#eeeeee" },
      { name: "Next.js API Routes", Icon: SiNextdotjs, color: "#e9edf1" },
      { name: "JWT", Icon: SiJsonwebtokens, color: "#eb76de" },
    ],
  },
  {
    category: "Databases and ORMs",
    tools: [
      { name: "PostgreSQL", Icon: SiPostgresql, color: "#729cc4" },
      { name: "Neon", Icon: SiNeon, color: "#00e599" },
      { name: "MongoDB", Icon: SiMongodb, color: "#58bb76" },
      { name: "Prisma", Icon: SiPrisma, color: "#b3c8e3" },
      { name: "Mongoose", Icon: SiMongoose, color: "#e67973" },
      { name: "Supabase", Icon: SiSupabase, color: "#43ce98" },
      { name: "Convex", Icon: SiConvex, color: "#f39a64" },
    ],
  },
  {
    category: "AI and LLMs",
    tools: [
      { name: "OpenAI API", Icon: RiOpenaiFill, color: "#8ee4c6" },
      { name: "Gemini API", Icon: SiGooglegemini, color: "#88aaff" },
      { name: "Claude", Icon: SiClaude, color: "#e59a7f" },
    ],
  },
  {
    category: "Cloud and deployment",
    tools: [
      { name: "Vercel", Icon: SiVercel, color: "#ffffff" },
      { name: "AWS", Icon: FaAws, color: "#ffae42" },
      { name: "DigitalOcean", Icon: SiDigitalocean, color: "#5299ff" },
      { name: "Render", Icon: SiRender, color: "#c99fff" },
      { name: "Netlify", Icon: SiNetlify, color: "#43dbc9" },
    ],
  },
  {
    category: "Testing and developer tools",
    tools: [
      { name: "Vitest", Icon: SiVitest, color: "#aad452" },
      { name: "Postman", Icon: SiPostman, color: "#ff825e" },
      { name: "Git", Icon: SiGit, color: "#ff7058" },
      { name: "GitHub", Icon: SiGithub, color: "#ffffff" },
      { name: "VS Code", Icon: VscVscode, color: "#53acff" },
      { name: "npm", Icon: SiNpm, color: "#f67880" },
      { name: "Yarn", Icon: SiYarn, color: "#58b4db" },
    ],
  },
  {
    category: "Analytics and automation",
    tools: [
      { name: "GA4", Icon: SiGoogleanalytics, color: "#ffb43e" },
      { name: "GTM", Icon: SiGoogletagmanager, color: "#6aa8ff" },
      { name: "Meta Pixel / CAPI", Icon: SiMeta, color: "#639bff" },
      { name: "Zapier", Icon: SiZapier, color: "#ff865c" },
      { name: "Make", Icon: SiMake, color: "#cb85fa" },
      { name: "n8n", Icon: SiN8N, color: "#ff8095" },
    ],
  },
  {
    category: "Web3",
    tools: [
      { name: "Solidity", Icon: SiSolidity, color: "#aeb6d4" },
      { name: "Hardhat", Icon: HardhatLogo, color: "#ffcf47" },
      { name: "Ethers.js", Icon: SiEthers, color: "#a6a9ff" },
      { name: "WalletConnect", Icon: SiWalletconnect, color: "#63adff" },
    ],
  },
];

export function TechStack() {
  const [selected, setSelected] = useState(0);
  const current = groups[selected];

  return (
    <section className="shell tech-stack" id="tech-stack" aria-labelledby="stack-title">
      <h2 id="stack-title">Technical toolkit</h2>
      <div className="tool-browser">
        <div className="tool-categories" role="group" aria-label="Tool categories">
          {groups.map(({ category }, index) => (
            <button key={category} type="button" aria-pressed={index === selected}
              aria-controls="tool-panel" onClick={() => setSelected(index)}>
              {category}
            </button>
          ))}
        </div>
        <label className="tool-picker">
          Category
          <select aria-label="Tool category" value={selected} onChange={(event) => setSelected(Number(event.target.value))}>
            {groups.map(({ category }, index) => <option key={category} value={index}>{category}</option>)}
          </select>
        </label>
        <section id="tool-panel" className="tool-panel" aria-labelledby="tool-panel-title">
          <header><h3 id="tool-panel-title">{current.category}</h3><span>{current.tools.length} tools</span></header>
          <ul>
            {current.tools.map(({ name, Icon, color }) => (
              <li key={name} style={{ "--logo-color": color } as CSSProperties}>
                <span className="tool-logo"><Icon size={28} aria-hidden="true" /></span>
                <span>{name}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
