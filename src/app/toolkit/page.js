import { Code2, Cpu, Database, Sparkles } from "lucide-react";
import { PageHeader, PageShell } from "@/components/page-shell";

export const metadata = {
   title: "Toolkit — Shani Prajapati",
   description:
      "The technologies, frameworks, and tools I use to build web applications, engineer systems, and keep learning.",
   openGraph: {
      title: "Toolkit — Shani Prajapati",
      description: "My active development toolkit and favorite technologies.",
   },
};

const TOOL_CATEGORIES = [
   {
      title: "Languages & foundations",
      description:
         "Programming languages and web fundamentals I use across coursework, problem-solving, and projects.",
      icon: <Code2 className="h-5 w-5" />,
      items: [
         "Java",
         "JavaScript",
         "TypeScript",
         "Python",
         "HTML",
         "CSS",
         "Data Structures & Algorithms",
      ],
   },
   {
      title: "Frontend development",
      description:
         "Tools I use to build responsive interfaces and interactive web experiences.",
      icon: <Code2 className="h-5 w-5" />,
      items: [
         "React",
         "Next.js",
         "Tailwind CSS",
         "Responsive UI",
      ],
   },
   {
      title: "Backend & real-time systems",
      description:
         "Backend frameworks, databases, and real-time technologies used in my full-stack projects.",
      icon: <Database className="h-5 w-5" />,
      items: [
         "Node.js",
         "Express.js",
         "MongoDB",
         "MYSQL",
         "PostgreSQL",
         "Redis",
         "Prisma",
         "REST APIs",
         "WebSockets",
         "Yjs",
      ],
   },
   {
      title: "AI, integrations & auth",
      description:
         "Applied AI and service integrations explored through learning, privacy, and full-stack applications.",
      icon: <Sparkles className="h-5 w-5" />,
      items: [
         "OpenAI API",
         "Computer Vision",
         "NLP",
         "Google OAuth",
         "JWT",
      ],
   },
   {
      title: "Machine learning & deep learning",
      description:
         "Core concepts I’m studying and exploring through coursework and AI-focused projects.",
      icon: <Sparkles className="h-5 w-5" />,
      items: [
         "Supervised & Unsupervised Learning",
         "Regression & Classification",
         "Data Preprocessing",
         "Model Training & Evaluation",
         "Neural Networks",
         "Backpropagation",
         "CNNs",
         "RNNs & LSTMs",
         "Transformers & Attention",
         "NLP",
         "LLMs & Prompt Engineering",
      ],
   },
   {
      title: "Tools & shipping",
      description:
         "The development and deployment tools I use to build, collaborate, and publish projects.",
      icon: <Cpu className="h-5 w-5" />,
      items: ["Git", "GitHub", "Docker", "AWS", "Cloudinary", "VS Code", "Postman"],
   },
];

export default function ToolkitPage() {
   return (
      <PageShell>
         <PageHeader
            eyebrow="/ toolkit"
            title="Building my software engineering toolkit."
            description="As a fourth-year student aspiring to become a software engineer, I’m strengthening computer science fundamentals while applying them in full-stack, real-time, and AI-powered projects."
         />

         <div className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
            <div className="grid gap-6 lg:grid-cols-2">
               <section className="bento-card p-8">
                  <h2 className="text-2xl font-semibold">What I use most</h2>
                  <p className="mt-4 text-muted-foreground">
                     My experience comes from combining coursework and consistent
                     problem-solving with hands-on projects. I focus on understanding
                     how the frontend, backend, and data layer fit together, while
                     learning to make thoughtful engineering trade-offs.
                  </p>
                  <div className="mt-6 space-y-4">
                     <div>
                        <div className="font-mono text-xs uppercase tracking-[0.2em] text-ember">
                           Web development
                        </div>
                        <p className="mt-2 text-muted-foreground">
                           I use React and Next.js to create responsive interfaces and
                           connect them to full-stack application features.
                        </p>
                     </div>
                     <div>
                        <div className="font-mono text-xs uppercase tracking-[0.2em] text-ember">
                           Backend & data
                        </div>
                        <p className="mt-2 text-muted-foreground">
                           My projects have given me practical experience with APIs,
                           authentication, databases, and real-time communication.
                        </p>
                     </div>
                     <div>
                        <div className="font-mono text-xs uppercase tracking-[0.2em] text-ember">
                           Growing as an engineer
                        </div>
                        <p className="mt-2 text-muted-foreground">
                           I’m continuing to deepen my DSA, system design, and AI/ML
                           knowledge through study and practical experimentation.
                        </p>
                     </div>
                  </div>
               </section>

               <aside className="bento-card p-8">
                  <div className="font-mono text-xs uppercase tracking-[0.2em] text-ember">
                     Quick snapshot
                  </div>
                  <h3 className="mt-3 text-3xl font-semibold">
                     Learning by building.
                  </h3>
                  <p className="mt-4 text-muted-foreground">
                     I’m developing a broad foundation by applying what I learn to
                     complete projects, then improving them through feedback and
                     iteration.
                  </p>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                     {[
                        "Full-stack project experience",
                        "DSA & problem-solving",
                        "APIs & data modeling",
                        "Studying ML & deep learning",
                     ].map((value) => (
                        <div
                           key={value}
                           className="rounded-3xl border border-border bg-background px-4 py-3 text-sm text-muted-foreground"
                        >
                           {value}
                        </div>
                     ))}
                  </div>
               </aside>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
               {TOOL_CATEGORIES.map((category) => (
                  <section key={category.title} className="bento-card p-8">
                     <div className="flex items-center gap-3">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-ember/10 text-ember">
                           {category.icon}
                        </span>
                        <div>
                           <h3 className="text-xl font-semibold">{category.title}</h3>
                           <p className="mt-1 text-sm text-muted-foreground">
                              {category.description}
                           </p>
                        </div>
                     </div>
                     <div className="mt-6 grid gap-2 sm:grid-cols-2">
                        {category.items.map((item) => (
                           <div
                              key={item}
                              className="rounded-2xl border border-border bg-background px-4 py-3 text-sm font-medium text-foreground"
                           >
                              {item}
                           </div>
                        ))}
                     </div>
                  </section>
               ))}
            </div>

            <section className="mt-10 rounded-3xl border border-border bg-surface p-8">
               <div className="font-mono text-xs uppercase tracking-[0.2em] text-ember">
                  How I use it
               </div>
               <div className="mt-4 grid gap-4 lg:grid-cols-3">
                  <div className="rounded-3xl border border-border bg-background p-6 text-sm text-muted-foreground">
                     <div className="font-semibold text-foreground">Build</div>
                     <p className="mt-2">
                        Turning ideas into working web applications with React,
                        Next.js, and the backend technologies I’m learning through
                        projects.
                     </p>
                  </div>
                  <div className="rounded-3xl border border-border bg-background p-6 text-sm text-muted-foreground">
                     <div className="font-semibold text-foreground">Inspect</div>
                     <p className="mt-2">
                        Using browser tools and project testing to find issues, understand
                        how features behave, and make improvements step by step.
                     </p>
                  </div>
                  <div className="rounded-3xl border border-border bg-background p-6 text-sm text-muted-foreground">
                     <div className="font-semibold text-foreground">Improve</div>
                     <p className="mt-2">
                        Building on my computer science fundamentals while exploring
                        system design, AI/ML, and the engineering practices used by
                        software teams.
                     </p>
                  </div>
               </div>
            </section>
         </div>
      </PageShell>
   );
}
