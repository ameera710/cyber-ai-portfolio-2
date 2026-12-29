import type { Metadata } from "next";
import { ContactPageContent } from "@/components/pages/ContactPageContent";

export const metadata: Metadata = { title: "Contact", description: "Get in touch about job opportunities and projects." };

export default function ContactPage() { return <ContactPageContent />; }
