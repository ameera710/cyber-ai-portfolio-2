import type { Metadata } from "next";
import { ContactPageContent } from "@/components/pages/ContactPageContent";

export const metadata: Metadata = { title: "Contact", description: "Contact page with editable email, GitHub, LinkedIn, and a mailto-based form." };

export default function ContactPage() { return <ContactPageContent />; }
