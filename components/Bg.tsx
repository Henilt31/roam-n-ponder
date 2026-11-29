import bg from "@/lib/bg.json";
export default function Bg() { return <div className="bg" aria-hidden dangerouslySetInnerHTML={{ __html: bg.html }} />; }
