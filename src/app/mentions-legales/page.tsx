import type { Metadata } from 'next';
import LegalPage, { type LegalSection } from '@/components/legal/LegalPage';

export const metadata: Metadata = {
  title: 'Mentions légales',
  description:
    'Mentions légales du site DameDéco : éditeur, hébergement, propriété intellectuelle, données personnelles et droit applicable.',
};

const sections: LegalSection[] = [
  {
    id: 'editeur',
    title: 'Éditeur du site',
    content: (
      <>
        <p>
          Le site <strong>damedeco.shop</strong> est édité par <strong>DameDéco</strong> (import &amp;
          commerce), entreprise individuelle, basée au Parcelle Assénie / Dakar, Sénégal.
        </p>
        <p>
          Responsable : Dame SARR — Téléphone / WhatsApp : +221 77 133 36 58 — E-mail :{' '}
          <a href="mailto:damedeco1@gmail.com">damedeco1@gmail.com</a>
        </p>
        <p>NINEA / RCCM : [numéros ou « non immatriculé »].</p>
      </>
    ),
  },
  {
    id: 'hebergement',
    title: 'Hébergement',
    content: (
      <p>
        Le site est hébergé par <strong>Hostinger International Ltd</strong>, 61 Lordou Vironos
        Street, 6023 Larnaca, Chypre. Le serveur (VPS) est situé à Paris, France.
      </p>
    ),
  },
  {
    id: 'propriete',
    title: 'Propriété intellectuelle',
    content: (
      <>
        <p>
          Les textes, photographies, logo et éléments graphiques de ce site sont protégés par le droit
          de la propriété intellectuelle. Toute reproduction, sans autorisation écrite de DameDéco,
          est interdite.
        </p>
        <p>
          Les photos des produits sont indicatives et peuvent légèrement différer du produit réel
          (couleurs, dimensions, matière).
        </p>
      </>
    ),
  },
  {
    id: 'donnees',
    title: 'Données personnelles',
    content: (
      <>
        <p>
          Les informations que vous nous transmettez (nom, téléphone, adresse, e-mail) servent
          uniquement à traiter vos commandes et à répondre à vos demandes. Elles ne sont jamais
          vendues à des tiers.
        </p>
        <p>
          Conformément à la loi sénégalaise n° 2008-12 relative à la protection des données à
          caractère personnel, vous disposez d'un droit d'accès, de rectification et de suppression
          de vos données. Pour l'exercer, écrivez à{' '}
          <a href="mailto:damedeco1@gmail.com">damedeco1@gmail.com</a>.
        </p>
      </>
    ),
  },
  {
    id: 'cookies',
    title: 'Cookies',
    content: (
      <p>
        Ce site utilise des cookies nécessaires à son fonctionnement et, le cas échéant, des cookies
        de mesure d'audience. Vous pouvez les désactiver dans les paramètres de votre navigateur.
      </p>
    ),
  },
  {
    id: 'responsabilite',
    title: 'Responsabilité',
    content: (
      <p>
        DameDéco publie des informations avec soin, sans pouvoir garantir l'absence totale d'erreur.
        Sa responsabilité ne peut être engagée pour un dommage lié à l'utilisation du site ou des
        informations qu'il contient.
      </p>
    ),
  },
  {
    id: 'droit',
    title: 'Droit applicable',
    content: (
      <p>
        Le présent site est soumis au droit sénégalais. En cas de litige, les tribunaux de Dakar sont
        compétents.
      </p>
    ),
  },
];

export default function MentionsLegalesPage() {
  return (
    <LegalPage
      title="Mentions légales"
      intro="Les présentes mentions légales décrivent l'éditeur du site damedeco.shop et les règles applicables à son utilisation."
      sections={sections}
    />
  );
}
