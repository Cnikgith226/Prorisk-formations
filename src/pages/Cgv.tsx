import LegalShell, { Encart, LegalLink, LegalList, type LegalSection } from '@/pages/legal/LegalShell'

const FORMULES = [
  { nom: 'Essentiel', prix: '99 € TTC', acces: '10 jours' },
  { nom: 'Complet', prix: '149 € TTC', acces: '20 jours' },
  { nom: 'Premium', prix: '199 € TTC', acces: '30 jours' },
]

const SECTIONS: LegalSection[] = [
  {
    id: 'section-1',
    title: 'Objet et champ d’application',
    body: (
      <>
        <p>
          Les présentes Conditions Générales de Vente (CGV) régissent les ventes de formations en
          ligne à la prévention des risques professionnels du BTP proposées par{' '}
          <strong className="font-semibold text-night-900">PRORISK-FORMATIONS</strong> sur le site
          prorisk-formations.com : Risques Plomb, Risques Amiante, Silice Cristalline et Curage &
          Démolition.
        </p>
        <p>
          Toute commande passée sur le site implique l'acceptation pleine et entière des présentes
          CGV. Elles s'appliquent à tout acheteur, particulier ou professionnel, ci-après « le
          Client » ou « l'apprenant ».
        </p>
      </>
    ),
  },
  {
    id: 'section-2',
    title: 'Formations et tarifs',
    body: (
      <>
        <p>
          Chaque thématique est proposée en trois formules, accessibles 24 h/24 pendant une durée
          déterminée à compter de l'activation du compte. Les prix sont exprimés en euros,{' '}
          <strong className="font-semibold text-night-900">toutes taxes comprises (TTC)</strong>.
        </p>
        <div className="overflow-x-auto rounded-xl border border-night-900/10 bg-white">
          <table className="w-full min-w-[480px] border-collapse text-[15px]">
            <thead>
              <tr className="bg-night-900 text-left">
                <th className="px-4 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-ivory-50">
                  Formule
                </th>
                <th className="px-4 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-ivory-50">
                  Prix TTC
                </th>
                <th className="px-4 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-ivory-50">
                  Durée d’accès
                </th>
              </tr>
            </thead>
            <tbody>
              {FORMULES.map((f, i) => (
                <tr key={f.nom} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F6F4EE]'}>
                  <td className="border-t border-night-900/10 px-4 py-3 font-semibold text-night-900">
                    {f.nom}
                  </td>
                  <td className="border-t border-night-900/10 px-4 py-3 whitespace-nowrap">
                    {f.prix}
                  </td>
                  <td className="border-t border-night-900/10 px-4 py-3 whitespace-nowrap">
                    {f.acces}, 24 h/24
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Le tarif est celui en vigueur au jour de la commande. Chaque formule comprend l'accès aux
          modules de la thématique choisie, le quiz de validation et l'attestation de fin de
          formation en cas de réussite.
        </p>
      </>
    ),
  },
  {
    id: 'section-3',
    title: 'Commande et paiement',
    body: (
      <>
        <p>
          La commande s'effectue en ligne : choix de la thématique et de la formule, création du
          compte, puis paiement. Le paiement est traité par{' '}
          <strong className="font-semibold text-night-900">Stripe</strong>, prestataire de paiement
          certifié PCI-DSS. Les transactions sont chiffrées (TLS) et{' '}
          <strong className="font-semibold text-night-900">
            aucune donnée bancaire n'est stockée
          </strong>{' '}
          sur nos serveurs.
        </p>
        <LegalList
          items={[
            <>Paiement par carte bancaire (Visa, Mastercard, CB), en une fois.</>,
            <>
              La commande est ferme dès validation du paiement ; un e-mail de confirmation avec vos
              identifiants de connexion vous est envoyé immédiatement.
            </>,
            <>Une facture est disponible sur demande à contact@prorisk-formations.com.</>,
          ]}
        />
      </>
    ),
  },
  {
    id: 'section-4',
    title: 'Accès aux formations',
    body: (
      <>
        <p>
          L'accès est ouvert dès confirmation du paiement, pour une durée de{' '}
          <strong className="font-semibold text-night-900">10, 20 ou 30 jours</strong> selon la
          formule choisie (Essentiel, Complet, Premium), 24 h/24 et 7 j/7, sur ordinateur, tablette
          ou mobile.
        </p>
        <LegalList
          items={[
            <>L'accès est strictement personnel et lié au compte de l'apprenant.</>,
            <>
              Des e-mails de rappel sont envoyés avant expiration de l'accès (à J-7 puis à J-1).
            </>,
            <>
              En cas de difficulté technique, notre support répond sous 24 à 48 h ouvrées via le
              formulaire de contact.
            </>,
          ]}
        />
      </>
    ),
  },
  {
    id: 'section-5',
    title: 'Quiz de validation et attestation',
    body: (
      <>
        <p>
          Chaque formation se conclut par un{' '}
          <strong className="font-semibold text-night-900">quiz de 20 questions</strong>. La
          formation est validée avec un score d'au moins{' '}
          <strong className="font-semibold text-night-900">12 bonnes réponses sur 20</strong>.
        </p>
        <p>
          En cas de réussite, une{' '}
          <strong className="font-semibold text-night-900">attestation de fin de formation</strong>{' '}
          nominative est générée immédiatement et téléchargeable depuis l'espace apprenant. En cas
          d'échec, le quiz peut être repassé pendant toute la durée d'accès restante.
        </p>
      </>
    ),
  },
  {
    id: 'section-6',
    title: 'Droit de rétractation',
    body: (
      <>
        <Encart label="Rétractation">
          <p>
            Conformément à l'article L. 221-18 du Code de la consommation, le Client consommateur
            dispose d'un délai de <strong className="font-semibold text-night-900">14 jours</strong>{' '}
            à compter de la commande pour exercer son droit de rétractation, sans motif ni
            pénalité, par e-mail à{' '}
            <LegalLink to="mailto:contact@prorisk-formations.com">
              contact@prorisk-formations.com
            </LegalLink>
            .
          </p>
          <p>
            Toutefois, pour les contenus numériques fournis immédiatement, l'apprenant qui
            commence la formation (accès consommé aux modules ou au quiz) renonce expressément à
            son droit de rétractation, conformément à l'article L. 221-28 du Code de la
            consommation.
          </p>
        </Encart>
        <p>
          Les présentes CGV sont soumises au <strong className="font-semibold text-night-900">droit
          français</strong>. En cas de litige, une solution amiable sera recherchée en priorité
          avant toute action judiciaire.
        </p>
      </>
    ),
  },
  {
    id: 'section-7',
    title: 'Responsabilité',
    body: (
      <>
        <p>
          PRORISK-FORMATIONS s'engage à fournir des contenus de formation rigoureux et actualisés.
          Les formations ont une vocation de prévention et de sensibilisation : elles ne se
          substituent ni aux obligations réglementaires de formation habilitante de l'employeur, ni
          aux consignes de sécurité propres à chaque chantier.
        </p>
        <p>
          L'association ne saurait être tenue responsable des interruptions de service liées à la
          maintenance, aux réseaux de télécommunication ou à un cas de force majeure, ni d'un usage
          des contenus non conforme à leur objet pédagogique.
        </p>
      </>
    ),
  },
  {
    id: 'section-8',
    title: 'Médiation et litiges',
    body: (
      <>
        <p>
          En cas de litige non résolu par échange amiable, le Client consommateur peut recourir
          gratuitement à un médiateur de la consommation, conformément aux articles L. 611-1 et
          suivants du Code de la consommation. Les coordonnées du médiateur compétent sont
          communiquées sur simple demande à{' '}
          <LegalLink to="mailto:contact@prorisk-formations.com">
            contact@prorisk-formations.com
          </LegalLink>
          .
        </p>
        <p>
          À défaut de résolution amiable ou de médiation, le litige sera porté devant les
          juridictions françaises compétentes.
        </p>
      </>
    ),
  },
]

export default function Cgv() {
  return (
    <LegalShell
      crumb="CGV"
      title={
        <>
          Conditions Générales de{' '}
          <em className="font-semibold italic text-[#B87700]">Vente</em>
        </>
      }
      updatedAt="12 mars 2026"
      readingTime="7 min"
      sections={SECTIONS}
    />
  )
}
