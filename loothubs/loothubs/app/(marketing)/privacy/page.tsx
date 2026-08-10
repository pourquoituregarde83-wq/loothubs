import { type Metadata } from "next";
import { LegalPage } from "@/components/marketing/legal-page";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Comment LootHubs collecte, utilise et protège vos données personnelles.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Légal"
      title="Politique de confidentialité"
      updated="5 août 2026"
      sections={[
        {
          id: "donnees-collectees",
          heading: "1. Données collectées",
          body: (
            <>
              <p>
                Nous collectons les données que vous nous fournissez directement : nom, adresse
                e-mail, informations de facturation, ainsi que les données techniques générées
                lors de votre navigation (adresse IP, type d'appareil, pages consultées).
              </p>
              <p>
                Aucune donnée bancaire n'est stockée sur nos serveurs : les paiements sont traités
                exclusivement par nos prestataires certifiés PCI-DSS.
              </p>
            </>
          ),
        },
        {
          id: "utilisation",
          heading: "2. Utilisation des données",
          body: (
            <p>
              Vos données sont utilisées pour fournir et améliorer nos services, traiter vos
              commandes, assurer le support technique et vous informer des mises à jour
              importantes concernant vos produits.
            </p>
          ),
        },
        {
          id: "partage",
          heading: "3. Partage des données",
          body: (
            <p>
              Nous ne vendons aucune donnée personnelle. Certaines données peuvent être partagées
              avec des prestataires techniques (hébergement, paiement, support) strictement dans
              le cadre de l'exécution de nos services.
            </p>
          ),
        },
        {
          id: "conservation",
          heading: "4. Conservation des données",
          body: (
            <p>
              Vos données sont conservées pendant toute la durée de votre compte actif, puis
              archivées ou supprimées conformément aux obligations légales applicables après sa
              fermeture.
            </p>
          ),
        },
        {
          id: "droits",
          heading: "5. Vos droits",
          body: (
            <p>
              Vous disposez d'un droit d'accès, de rectification, de suppression et de portabilité
              de vos données. Vous pouvez exercer ces droits à tout moment depuis votre profil ou
              en nous contactant directement.
            </p>
          ),
        },
        {
          id: "cookies",
          heading: "6. Cookies",
          body: (
            <p>
              Nous utilisons des cookies strictement nécessaires au fonctionnement du site, ainsi
              que des cookies de mesure d'audience anonymisés. Vous pouvez gérer vos préférences
              à tout moment depuis votre navigateur.
            </p>
          ),
        },
        {
          id: "securite",
          heading: "7. Sécurité",
          body: (
            <p>
              Nous mettons en œuvre des mesures techniques et organisationnelles adaptées pour
              protéger vos données contre tout accès non autorisé, perte ou altération.
            </p>
          ),
        },
        {
          id: "contact",
          heading: "8. Contact",
          body: (
            <p>
              Pour toute question relative à cette politique, contactez notre équipe via notre{" "}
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
