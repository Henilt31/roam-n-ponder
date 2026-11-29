import Link from "next/link";
import { ArrowLeft, Code2, Github, Linkedin, Instagram } from "lucide-react";
const links = [
  { href: "https://github.com/Henilt31", label: "GitHub", Icon: Github },
  { href: "https://www.linkedin.com/in/henil-thakkar-54bb3227a/", label: "LinkedIn", Icon: Linkedin },
  { href: "https://www.instagram.com/henil1883/", label: "Instagram", Icon: Instagram },
];
export default function About() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <div className="card !rounded-3xl" style={{ "--c": "#6366f1" } as never}>
        <div className="px-8 py-5" style={{ borderBottom: "1px solid var(--bd)" }}><Link href="/" className="inline-flex items-center gap-2 font-semibold"><ArrowLeft size={20} />Back to Feed</Link></div>
        <div className="grid gap-10 p-8 md:grid-cols-[233px_1fr]">
          <div>
            <img src="https://github.com/Henilt31.png" alt="Henil's GitHub profile picture" className="aspect-square w-full rounded-2xl object-cover" />
            <h1 className="mt-6 text-3xl font-bold">Henil</h1>
            <p className="mt-1 opacity-60">A Curious Tech Explorer</p>
            <div className="mt-6 flex gap-3">
              {links.map(({ href, label, Icon }) => (
                <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" aria-label={label} title={label} className="grid h-11 w-11 place-items-center rounded-full border transition hover:scale-110" style={{ borderColor: "var(--bd)" }}><Icon size={20} /></a>
              ))}
            </div>
          </div>
          <div className="space-y-5 text-[17px] leading-[1.75]">
            <h2 className="flex items-center gap-3 text-2xl font-bold"><Code2 />A Little About Me? Sure!</h2>
            <p>Hey! I&apos;m Henil, a developer, tech enthusiast, and a curious mind who loves exploring the endless possibilities of technology. I&apos;m fascinated by Artificial Intelligence, intelligent systems, and the art of turning random ideas into something real. I enjoy experimenting with new technologies, building things from scratch, and occasionally going down rabbit holes that start with a simple Google search and end three hours later with 27 open tabs.</p>
            <p>Whether I&apos;m experimenting with local LLMs, building AI-powered tools and autonomous agents, exploring system architectures, or breaking things just to understand how they work, I love getting my hands dirty with technology. I&apos;m particularly interested in AI/ML, Generative AI, automation, and developer tools. There&apos;s always something new to explore, something to build, or something that refuses to work for absolutely no reason.</p>
            <p>When I&apos;m not buried in code, you can probably find me brainstorming my next ambitious idea, playing badminton, exploring random corners of the internet, or enjoying a perfectly chilled Iced Americano while pretending I have my life completely figured out.</p>
            <p>This little corner of the internet is where I share my experiments, projects, lessons, occasional failures, and everything interesting I stumble upon along the way.</p>
            <p className="font-bold">Build things. Break things. Learn things. Repeat. And never run out of coffee. ☕</p>
          </div>
        </div>
      </div>
    </main>
  );
}
