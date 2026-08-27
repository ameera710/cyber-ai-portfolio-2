import type { Metadata } from "next";
import { AboutPageContent } from "@/components/pages/AboutPageContent";

export const metadata: Metadata = { title: "About", description: "About my approach to cybersecurity, AI, and web development." };

export default function AboutPage() { return <AboutPageContent />; }
