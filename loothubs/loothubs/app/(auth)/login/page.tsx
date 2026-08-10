import { type Metadata } from "next";
import { AuthCard } from "@/components/auth/auth-card";
import { KeyForm } from "@/components/auth/key-form";

export const metadata: Metadata = {
  title: "Connexion",
  description: "Connectez-vous avec votre clé d'accès LootHubs.",
};

export default function LoginPage() {
  return (
    <AuthCard
      eyebrow="Bienvenue"
      title="Entrez votre clé"
      subtitle="Votre clé d'accès vous a été fournie lors de votre achat."
    >
      <KeyForm />
    </AuthCard>
  );
}
