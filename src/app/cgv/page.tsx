import type { Metadata } from 'next';
import LegalPage, { type LegalSection } from '@/components/legal/LegalPage';

export const metadata: Metadata = {
  title: 'Conditions Générales de Vente',
  description:
    'Conditions générales de vente de DameDéco : produits, prix, commandes, vente en gros, paiement, livraison, retours et litiges.',
};

const highlights = [
  {
    label: 'Paiement',
    value: 'Wave, Orange Money, Free Money, virement ou espèces à la livraison [à confirmer]',
  },
  {
    label: 'Livraison',
    value: '[zones], délai indicatif [X jours]',
  },
  {
    label: 'Retours',
    value: '[X jours] après réception, photos requises',
  },
  {
    label: 'Gros',
    value: 'minimum [quantité ou montant], devis sur demande',
  },
];

const sections: LegalSection[] = [
  {
    id: 'objet',
    title: 'Objet',
    content: (
      <>
        <p>
          Les présentes conditions régissent les ventes d'articles de décoration et de textile de
          maison (rideaux, draps, couettes, tapis de prière, moquettes, tapis, etc.) effectuées par
          DameDéco, en détail et en gros, au Sénégal.
        </p>
        <p>
          Toute commande passée sur le site, par WhatsApp ou par téléphone implique l'acceptation
          des présentes conditions.
        </p>
      </>
    ),
  },
  {
    id: 'produits',
    title: 'Produits',
    content: (
      <>
        <p>
          Les produits sont présentés avec soin. Les couleurs et finitions peuvent varier légèrement
          selon l'écran ou l'éclairage.
        </p>
        <p>
          La vente est faite dans la limite des stocks disponibles. En cas de rupture après votre
          commande, vous êtes prévenu et remboursé rapidement.
        </p>
      </>
    ),
  },
  {
    id: 'prix',
    title: 'Prix',
    content: (
      <>
        <p>
          Les prix sont indiqués en francs CFA (FCFA). Des prix différents s'appliquent à la vente au
          détail et à la vente en gros.
        </p>
        <p>
          Les prix peuvent être modifiés ; une commande validée est facturée au prix confirmé lors de
          la commande.
        </p>
      </>
    ),
  },
  {
    id: 'commande',
    title: 'Commande',
    content: (
      <p>
        Vous pouvez commander via le site, par WhatsApp (+221 77 133 36 58) ou par téléphone. La
        commande est confirmée après accord sur le récapitulatif (produits, quantités, prix,
        livraison) et, le cas échéant, après réception du paiement.
      </p>
    ),
  },
  {
    id: 'gros',
    title: 'Vente en gros',
    content: (
      <>
        <p>
          Les ventes en gros sont soumises à un minimum de commande de [quantité ou montant].
        </p>
        <p>
          Des prix dégressifs s'appliquent à partir de [seuil]. Un devis écrit peut être établi sur
          demande et reste valable [durée].
        </p>
      </>
    ),
  },
  {
    id: 'paiement',
    title: 'Paiement',
    content: (
      <>
        <p>
          Modes acceptés : [Wave, Orange Money, Free Money, virement, espèces à la livraison].
        </p>
        <p>
          Pour les commandes en gros, un acompte de [%] peut être demandé avant la préparation. La
          marchandise reste la propriété de DameDéco jusqu'au paiement complet.
        </p>
      </>
    ),
  },
  {
    id: 'livraison',
    title: 'Livraison et retrait',
    content: (
      <>
        <p>
          Livraison à [zones desservies] dans un délai indicatif de [X jours]. Les frais sont
          [inclus / indiqués à la commande / à la charge du client].
        </p>
        <p>
          Retrait possible à [adresse]. Le risque est transféré au client à la remise de la
          marchandise.
        </p>
      </>
    ),
  },
  {
    id: 'retours',
    title: 'Échanges et remboursements',
    content: (
      <>
        <p>
          Pour un produit défectueux, non conforme ou endommagé à la livraison, vous pouvez demander
          un échange ou un remboursement dans les [X jours] suivant la réception, en envoyant photos
          et description à <a href="mailto:damedeco1@gmail.com">damedeco1@gmail.com</a>.
        </p>
        <p>
          Les produits découpés, lavés, utilisés ou abîmés ne sont ni repris ni échangés. Pour les
          commandes en gros, les réclamations doivent être signalées dans les [X jours].
        </p>
      </>
    ),
  },
  {
    id: 'garanties',
    title: 'Garanties',
    content: (
      <p>
        Les produits bénéficient de la garantie légale de conformité et de la garantie contre les
        vices cachés, selon le droit sénégalais applicable.
      </p>
    ),
  },
  {
    id: 'responsabilite-vente',
    title: 'Responsabilité',
    content: (
      <p>
        La responsabilité de DameDéco est limitée au montant de la commande concernée.
      </p>
    ),
  },
  {
    id: 'donnees-cgv',
    title: 'Données personnelles',
    content: (
      <p>
        Les données collectées lors d'une commande servent uniquement à la traiter. Voir les{' '}
        <a href="/mentions-legales">mentions légales</a> pour exercer vos droits.
      </p>
    ),
  },
  {
    id: 'litiges',
    title: 'Litiges',
    content: (
      <p>
        En cas de litige, contactez d'abord DameDéco pour une solution amiable. À défaut, les
        tribunaux de Dakar sont seuls compétents.
      </p>
    ),
  },
];

export default function CgvPage() {
  return (
    <LegalPage
      eyebrow="Informations légales"
      title="Conditions Générales de Vente"
      updated="Dernière mise à jour : [date]"
      intro="Les présentes conditions s'appliquent à toutes les commandes passées auprès de DameDéco, en détail comme en gros."
      highlights={highlights}
      sections={sections}
      whatsappUrl="https://wa.me/221771333658"
    />
  );
}
