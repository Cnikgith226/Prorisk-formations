import LegalShell, { Encart, LegalLink, type LegalSection } from '@/pages/legal/LegalShell'

const SECTIONS: LegalSection[] = [
  {
    id: 'section-1',
    title: 'Éditeur du site',
    body: (
      <>
        <p>
          Le site <strong className="font-semibold text-night-900">prorisk-formations.com</strong>{' '}
          est édité par l'association <strong className="font-semibold text-night-900">PRORISK-FORMATIONS</strong>,
          organisme de formation spécialisé dans la prévention des risques professionnels du BTP.
        </p>
        <Encart label="Éditeur du site">
          <p>
            <strong className="font-semibold text-night-900">PRORISK-FORMATIONS</strong>
            <br />
            Association déclarée (loi du 1<sup>er</sup> juillet 1901) — économie sociale et solidaire
            <br />
            Code APE : 85.59A — Formation continue d'adultes
            <br />
            Siège social : Fresnes (Val-de-Marne, 94), France
            <br />
            SIREN : en cours de publication
            <br />
            SIRET : en cours de publication
            <br />
            Directeur de la publication : ProRisk Formations
            <br />
            Contact :{' '}
            <LegalLink to="mailto:contact@prorisk-formations.com">
              contact@prorisk-formations.com
            </LegalLink>
          </p>
        </Encart>
      </>
    ),
  },
  {
    id: 'section-2',
    title: 'Hébergement',
    body: (
      <>
        <p>
          Le site est hébergé par un prestataire professionnel garantissant la disponibilité et la
          sécurité des données :
        </p>
        <Encart label="Hébergeur">
          <p>
            <strong className="font-semibold text-night-900">OVHcloud — OVH SAS</strong>
            <br />
            2 rue Kellermann, 59100 Roubaix, France
            <br />
            Téléphone : +33 (0)9 72 10 10 07
            <br />
            Site :{' '}
            <LegalLink to="https://www.ovhcloud.com">www.ovhcloud.com</LegalLink>
          </p>
        </Encart>
      </>
    ),
  },
  {
    id: 'section-3',
    title: 'Propriété intellectuelle',
    body: (
      <>
        <p>
          L'ensemble des contenus présents sur le site — textes, supports de formation, vidéos,
          quiz, illustrations, logos, charte graphique et code source — est la propriété exclusive
          de <strong className="font-semibold text-night-900">PRORISK-FORMATIONS</strong> ou fait
          l'objet d'une autorisation d'utilisation.
        </p>
        <p>
          Toute reproduction, représentation, modification, publication ou adaptation de tout ou
          partie des éléments du site, quel que soit le moyen ou le procédé utilisé, est interdite
          sans l'autorisation écrite préalable de l'association. L'accès aux contenus de formation
          est strictement personnel : le partage d'identifiants ou la diffusion des supports
          constitue une contrefaçon passible des sanctions prévues par le Code de la propriété
          intellectuelle.
        </p>
      </>
    ),
  },
  {
    id: 'section-4',
    title: 'Données personnelles',
    body: (
      <>
        <p>
          Dans le cadre de son activité, PRORISK-FORMATIONS collecte et traite des données
          personnelles (compte apprenant, progression, résultats aux quiz, données de facturation).
          Ces traitements sont réalisés conformément au Règlement Général sur la Protection des
          Données (RGPD) et à la loi Informatique et Libertés.
        </p>
        <p>
          Le détail des données collectées, des finalités, des durées de conservation et de vos
          droits est décrit dans notre{' '}
          <LegalLink to="/confidentialite">politique de confidentialité</LegalLink>.
        </p>
      </>
    ),
  },
  {
    id: 'section-5',
    title: 'Cookies',
    body: (
      <>
        <p>
          Le site utilise des cookies strictement nécessaires à son fonctionnement (session,
          sécurité, mémorisation de vos préférences) ainsi que des cookies de mesure d'audience
          anonymisés. Aucun cookie publicitaire tiers n'est déposé.
        </p>
        <p>
          La liste complète des cookies, leur finalité et leur durée de conservation figure dans la{' '}
          <LegalLink to="/confidentialite">politique de confidentialité (section Cookies)</LegalLink>.
          Vous pouvez à tout moment configurer votre navigateur pour refuser les cookies non
          essentiels.
        </p>
      </>
    ),
  },
  {
    id: 'section-6',
    title: 'Crédits et contact',
    body: (
      <>
        <p>
          <strong className="font-semibold text-night-900">Crédits.</strong> Design et développement
          : PRORISK-FORMATIONS. Typographies : Sora, Inter et JetBrains Mono (Google Fonts). Icônes
          : Lucide. Photographies : banques d'images libres de droits.
        </p>
        <p>
          <strong className="font-semibold text-night-900">Contact.</strong> Pour toute question
          relative au site, à son contenu ou à l'exercice de vos droits, vous pouvez nous écrire à{' '}
          <LegalLink to="mailto:contact@prorisk-formations.com">
            contact@prorisk-formations.com
          </LegalLink>{' '}
          ou utiliser notre <LegalLink to="/contact">formulaire de contact</LegalLink>. Nous
          répondons sous 24 h ouvrées.
        </p>
      </>
    ),
  },
]

export default function MentionsLegales() {
  return (
    <LegalShell
      crumb="Mentions légales"
      title="Mentions légales"
      updatedAt="12 mars 2026"
      readingTime="5 min"
      sections={SECTIONS}
    />
  )
}
