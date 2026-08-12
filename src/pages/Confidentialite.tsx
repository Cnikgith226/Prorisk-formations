import LegalShell, { Encart, LegalLink, LegalList, type LegalSection } from '@/pages/legal/LegalShell'

const COOKIES = [
  { nom: 'Session de connexion', finalite: 'Maintien de votre session apprenant sécurisée', duree: 'Session' },
  { nom: 'Préférences', finalite: 'Mémorisation de vos choix d’affichage (bandeau, progression)', duree: '12 mois' },
  { nom: 'Mesure d’audience', finalite: 'Statistiques de fréquentation anonymisées', duree: '13 mois' },
]

const SECTIONS: LegalSection[] = [
  {
    id: 'section-1',
    title: 'Responsable de traitement',
    body: (
      <>
        <p>
          Le responsable de traitement des données personnelles collectées sur
          prorisk-formations.com est l'association{' '}
          <strong className="font-semibold text-night-900">PRORISK-FORMATIONS</strong>, siège social
          à Fresnes (Val-de-Marne, 94), France — code APE 85.59A « Formation continue d'adultes ».
        </p>
        <p>
          Pour toute question relative à vos données, vous pouvez écrire à notre référent
          protection des données (DPO) à{' '}
          <LegalLink to="mailto:contact@prorisk-formations.com">
            contact@prorisk-formations.com
          </LegalLink>
          .
        </p>
      </>
    ),
  },
  {
    id: 'section-2',
    title: 'Données collectées',
    body: (
      <>
        <p>Nous collectons uniquement les données nécessaires à la fourniture de nos formations :</p>
        <LegalList
          items={[
            <>
              <strong className="font-semibold text-night-900">Compte</strong> : nom, prénom,
              adresse e-mail, mot de passe chiffré.
            </>,
            <>
              <strong className="font-semibold text-night-900">Progression pédagogique</strong> :
              modules consultés, avancement, résultats aux quiz de 20 questions, attestations
              obtenues.
            </>,
            <>
              <strong className="font-semibold text-night-900">Paiement</strong> : traité
              intégralement par Stripe. Nous ne stockons{' '}
              <strong className="font-semibold text-night-900">aucune donnée de carte bancaire</strong>{' '}
              ; seules les références de transaction et de facturation nous sont transmises.
            </>,
            <>
              <strong className="font-semibold text-night-900">Contact</strong> : messages envoyés
              via le formulaire ou par e-mail.
            </>,
          ]}
        />
      </>
    ),
  },
  {
    id: 'section-3',
    title: 'Finalités et bases légales',
    body: (
      <>
        <p>Vos données sont traitées pour les finalités suivantes :</p>
        <LegalList
          items={[
            <>
              <strong className="font-semibold text-night-900">Exécution du contrat</strong> :
              création du compte, accès aux formations, envoi des identifiants après achat,
              délivrance des attestations.
            </>,
            <>
              <strong className="font-semibold text-night-900">E-mails automatiques de service</strong>{' '}
              : message de bienvenue, identifiants de connexion après achat, rappels d'expiration
              de l'accès à J-7 et J-1.
            </>,
            <>
              <strong className="font-semibold text-night-900">Obligations légales</strong> :
              facturation, comptabilité, justificatifs de formation.
            </>,
            <>
              <strong className="font-semibold text-night-900">Consentement</strong> : envoi de
              l'extrait gratuit de formation et de la newsletter, désinscription possible à tout
              moment.
            </>,
          ]}
        />
      </>
    ),
  },
  {
    id: 'section-4',
    title: 'Durées de conservation',
    body: (
      <>
        <LegalList
          items={[
            <>
              <strong className="font-semibold text-night-900">Compte et progression</strong> :
              durée de vie du compte, puis 3 ans après la dernière activité.
            </>,
            <>
              <strong className="font-semibold text-night-900">Attestations</strong> : conservées
              tant que le compte est actif, afin de permettre leur re-téléchargement.
            </>,
            <>
              <strong className="font-semibold text-night-900">Facturation</strong> : 10 ans,
              conformément aux obligations comptables.
            </>,
            <>
              <strong className="font-semibold text-night-900">Prospection (extrait gratuit,
              newsletter)</strong> : 3 ans à compter du dernier contact ou jusqu'au retrait du
              consentement.
            </>,
          ]}
        />
        <p>
          À l'issue de ces durées, les données sont supprimées ou anonymisées de manière
          irréversible.
        </p>
      </>
    ),
  },
  {
    id: 'section-5',
    title: 'Vos droits',
    body: (
      <>
        <Encart label="Vos droits">
          <p>
            Conformément au RGPD, vous disposez des droits suivants sur vos données :{' '}
            <strong className="font-semibold text-night-900">accès</strong>,{' '}
            <strong className="font-semibold text-night-900">rectification</strong>,{' '}
            <strong className="font-semibold text-night-900">effacement</strong>,{' '}
            <strong className="font-semibold text-night-900">portabilité</strong>,{' '}
            <strong className="font-semibold text-night-900">limitation</strong> et{' '}
            <strong className="font-semibold text-night-900">opposition</strong> au traitement,
            ainsi que le droit de retirer votre consentement à tout moment.
          </p>
          <p>
            Pour exercer ces droits, écrivez à{' '}
            <LegalLink to="mailto:contact@prorisk-formations.com">
              contact@prorisk-formations.com
            </LegalLink>{' '}
            en joignant un justificatif d'identité. Nous répondons sous 30 jours.
          </p>
        </Encart>
      </>
    ),
  },
  {
    id: 'section-6',
    title: 'Cookies',
    body: (
      <>
        <p>
          Le site dépose uniquement des cookies nécessaires à son fonctionnement et des cookies de
          mesure d'audience anonymisés. Aucun cookie publicitaire tiers n'est utilisé.
        </p>
        <div className="overflow-x-auto rounded-xl border border-night-900/10 bg-white">
          <table className="w-full min-w-[520px] border-collapse text-[15px]">
            <thead>
              <tr className="bg-night-900 text-left">
                <th className="px-4 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-ivory-50">
                  Cookie
                </th>
                <th className="px-4 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-ivory-50">
                  Finalité
                </th>
                <th className="px-4 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-ivory-50">
                  Durée
                </th>
              </tr>
            </thead>
            <tbody>
              {COOKIES.map((c, i) => (
                <tr key={c.nom} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F6F4EE]'}>
                  <td className="border-t border-night-900/10 px-4 py-3 font-semibold text-night-900">
                    {c.nom}
                  </td>
                  <td className="border-t border-night-900/10 px-4 py-3">{c.finalite}</td>
                  <td className="border-t border-night-900/10 px-4 py-3 whitespace-nowrap">
                    {c.duree}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Vous pouvez configurer votre navigateur pour refuser tout ou partie des cookies ; le
          refus des cookies de session empêche toutefois l'accès à votre espace apprenant.
        </p>
      </>
    ),
  },
  {
    id: 'section-7',
    title: 'Sécurité et sous-traitants',
    body: (
      <>
        <p>
          Nous mettons en œuvre des mesures techniques et organisationnelles appropriées :
          chiffrement des échanges (TLS), mots de passe hachés, accès restreint aux données,
          hébergement sécurisé.
        </p>
        <p>
          Nous faisons appel à des sous-traitants présentant des garanties suffisantes au regard du
          RGPD : <strong className="font-semibold text-night-900">Stripe</strong> (paiement,
          certifié PCI-DSS), notre <strong className="font-semibold text-night-900">hébergeur</strong>{' '}
          (infrastructure) et notre prestataire d'envoi d'e-mails transactionnels. Aucune donnée
          n'est vendue ni cédée à des tiers à des fins commerciales.
        </p>
      </>
    ),
  },
  {
    id: 'section-8',
    title: 'Réclamation auprès de la CNIL',
    body: (
      <>
        <p>
          Si vous estimez, après nous avoir contactés, que vos droits ne sont pas respectés, vous
          pouvez introduire une réclamation auprès de la{' '}
          <strong className="font-semibold text-night-900">
            Commission Nationale de l'Informatique et des Libertés (CNIL)
          </strong>{' '}
          : 3 place de Fontenoy, TSA 80715, 75334 Paris Cedex 07, ou sur{' '}
          <LegalLink to="https://www.cnil.fr">www.cnil.fr</LegalLink>.
        </p>
      </>
    ),
  },
]

export default function Confidentialite() {
  return (
    <LegalShell
      crumb="Confidentialité"
      title={
        <>
          Politique de{' '}
          <em className="font-semibold italic text-[#B87700]">confidentialité</em>
        </>
      }
      updatedAt="12 mars 2026"
      readingTime="6 min"
      sections={SECTIONS}
    />
  )
}
