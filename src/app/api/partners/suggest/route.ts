import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = (searchParams.get("q") || "").toLowerCase();

  // Mock suggestions: replace with real data later
  const all = [
    { id: "1", name: "NovaStack", tag: "SaaS" },
    { id: "2", name: "MedAI Labs", tag: "Healthtech" },
    { id: "3", name: "GreenRoute", tag: "Logistics" },
    { id: "4", name: "Finedge Capital", tag: "Fintech" },
    { id: "5", name: "AgriNova", tag: "AgriTech" },
  ];

  const filtered = q
    ? all.filter((x) => x.name.toLowerCase().includes(q))
    : [];

  return NextResponse.json(filtered);
}
