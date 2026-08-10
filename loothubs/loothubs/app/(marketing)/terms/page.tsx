import { type Metadata } from "next";
import { LegalPage } from "@/components/marketing/legal-page";

export const metadata: Metadata = {
  title: "Conditions d'utilisation",
  description: "Les conditions d'utilisation de la plateforme LootHubs.",
};

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Légal"
      title="Conditions d'utilisation"
      updated="5 août 2026"
      sections={[
        {
          id: "objet",
          heading: "1. Objet",
          body: (
            <p>
              Les présentes conditions régissent l'accès et l'utilisation de la plateforme
              LootHubs, ainsi que l'achat des produits numériques qui y sont proposés. En créant
              un compte ou en effectuant un achat, vous acceptez sans réserve ces conditions.
            </p>
          ),
        },
        {
          id: "compte",
          heading: "2. Création de compte",
          body: (
            <>
              <p>
                La création d'un compte requiert une adresse e-mail valide et un mot de passe
                respectant nos exigences minimales de sécurité. Vous êtes responsable de la
                confidentialité de vos identifiants.
              </p>
              <p>
                Un compte est strictement personnel. Toute utilisation frauduleuse constatée peut
                entraîner une suspension immédiate, sans préavis.
              </p>
            </>
          ),
        },
        {
          id: "licences",
          heading: "3. Licences et produits numériques",
          body: (
            <>
              <p>
                Chaque achat confère une licence d'utilisation non exclusive, valable pour un
                projet, incluant les mises à jour publiées pendant 12 mois suivant la date
                d'achat.
              </p>
              <p>
                La revente, la redistribution ou la sous-licence des produits est interdite, sauf
                mention contraire explicite figurant sur la fiche produit concernée.
              </p>
            </>
          ),
        },
        {
          id: "paiement",
          heading: "4. Paiement et facturation",
          body: (
            <p>
              Les paiements sont traités par des prestataires tiers certifiés. Les prix affichés
              sont exprimés toutes taxes comprises, sauf indication contraire. Une facture est
              émise automatiquement après chaque transaction validée.
            </p>
          ),
        },
        {
          id: "remboursement",
          heading: "5. Remboursements",
          body: (
            <p>
              Un remboursement peut être demandé dans un délai de 14 jours suivant l'achat, à
              condition que le produit n'ait pas été téléchargé. Passé ce délai, ou après
              téléchargement, aucun remboursement ne pourra être accordé.
            </p>
          ),
        },
        {
          id: "responsabilite",
          heading: "6. Limitation de responsabilité",
          body: (
            <p>
              LootHubs met tout en œuvre pour garantir la qualité et la disponibilité de ses
              produits, sans pouvoir garantir une compatibilité universelle avec tous les
              environnements d'intégration. LootHubs ne saurait être tenue responsable des pertes
              indirectes résultant de l'utilisation de ses produits.
            </p>
          ),
        },
        {
          id: "resiliation",
          heading: "7. Résiliation",
          body: (
            <p>
              Vous pouvez résilier votre compte à tout moment depuis votre profil. LootHubs se
              réserve le droit de suspendre ou résilier un compte en cas de violation avérée des
              présentes conditions.
            </p>
          ),
        },
        {
          id: "contact",
          heading: "8. Contact",
          body: (
            <p>
              Pour toute question relative à ces conditions, contactez-nous via notre{" "}
              <a href="/contact" className="text-ink underline underline-offset-2">
                page de contact
              </a>
              .
            </p>
          ),
        },
      ]}
    />
  );
}
