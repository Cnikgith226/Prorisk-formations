import type { ThemeContent } from './types'

/* ------------------------------------------------------------------ */
/* Risques Amiante — modules 1-4 (Essentiel), +5 (Complet), +6 (Premium) */
/* ------------------------------------------------------------------ */

export const AMIANTE: ThemeContent = {
  themeId: 'amiante',
  modules: [
    {
      id: 'amiante-m1',
      titre: 'Comprendre l’amiante',
      lecons: [
        {
          id: 'amiante-m1-l1',
          titre: 'Les fibres d’amiante et leurs pathologies',
          dureeMin: 12,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'L’amiante est un minéral fibreux aux propriétés exceptionnelles — résistance à la chaleur, au feu, à la traction — qui lui ont valu d’être incorporé dans plus de 3 000 matériaux de construction avant son interdiction en France en 1997. Son danger tient à la taille de ses fibres : invisibles à l’œil nu, elles se fragmentent en particules si fines qu’elles pénètrent jusqu’aux alvéoles pulmonaires et y restent piégées à vie.',
            },
            {
              kind: 'paragraphe',
              texte:
                'Les pathologies liées à l’amiante ont un point commun redoutable : une latence de 20 à 40 ans entre l’exposition et la maladie. L’asbestose (fibrose pulmonaire), les cancers bronchopulmonaires et le mésothéliome (cancer de la plèvre) font de l’amiante la première cause de cancer professionnel en France. Il n’existe pas de seuil d’exposition sans risque connu : même de faibles expositions répétées peuvent déclencher un mésothéliome des décennies plus tard.',
            },
            {
              kind: 'encadre',
              variante: 'a-retenir',
              titre: 'Latence et absence de seuil',
              texte:
                'Deux idées à garder en tête : la maladie se déclare 20 à 40 ans après l’exposition, et il n’existe pas de dose « sans risque ». Chaque fibre inhalée compte — d’où l’exigence absolue de prévention sur chaque intervention.',
            },
          ],
          pointsCles: [
            'Amiante : minéral fibreux interdit en France depuis 1997.',
            'Fibres invisibles qui atteignent les alvéoles et y restent piégées.',
            'Asbestose, cancers pulmonaires, mésothéliome : latence de 20 à 40 ans.',
            'Aucun seuil d’exposition sans risque : prévention absolue à chaque intervention.',
          ],
        },
        {
          id: 'amiante-m1-l2',
          titre: 'Les matériaux amiantés dans le bâtiment',
          dureeMin: 11,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'Tout bâtiment dont le permis de construire est antérieur au 1er juillet 1997 peut contenir de l’amiante. Les matériaux les plus friables — ceux qui libèrent des fibres au moindre contact — sont les flocages (projets ignifuges sur planchers et structures métalliques), les calorifugeages (isolation des canalisations et cuvelages) et les faux plafonds en fibres pulvérisées. Ils concentrent le risque maximal.',
            },
            {
              kind: 'sous-titre',
              texte: 'Les matériaux non friables, risqués dès qu’on les travaille',
            },
            {
              kind: 'liste',
              items: [
                'Plaques de fibrociment : toitures, bardages, conduits.',
                'Dalles de sol vinyle-amiante et colles associées.',
                'Joints, mastics et enduits bitumineux amiantés.',
                'Conduites d’eau en fibrociment enterrées.',
              ],
            },
            {
              kind: 'paragraphe',
              texte:
                'Un matériau non friable en bon état ne libère pas de fibres spontanément. Mais dès qu’on le perce, le découpe, le ponce ou le casse, il devient émetteur. C’est le piège classique du chantier : une simple fixation dans une plaque de fibrociment peut générer une exposition. D’où la règle d’or du BTP : pas de repérage, pas de travaux.',
            },
          ],
          pointsCles: [
            'Présomption d’amiante pour tout permis de construire avant le 1er juillet 1997.',
            'Flocages, calorifugeages, faux plafonds : matériaux friables à risque maximal.',
            'Fibrociment et dalles vinyle-amiante : dangereux dès qu’on les travaille.',
            'Règle d’or : pas de repérage, pas de travaux.',
          ],
        },
        {
          id: 'amiante-m1-l3',
          titre: 'Le réflexe repérage avant travaux',
          dureeMin: 11,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'Avant toute intervention sur un bâtiment d’avant 1997, le réflexe est de consulter le repérage amiante. Le maître d’ouvrage doit fournir les documents issus du dossier technique amiante (DTA) ou faire réaliser un repérage spécifique pour les parties concernées par les travaux. Ce document identifie, pièce par pièce et matériau par matériau, la présence avérée ou suspectée d’amiante.',
            },
            {
              kind: 'paragraphe',
              texte:
                'Sur le terrain, l’opérateur confronte le repérage à la réalité : un document ancien peut être incomplet, une cloison masquée révéler un flocage. Toute découverte fortuite en cours de chantier impose une conduite immuable : arrêt immédiat des travaux dans la zone, balisage, information du donneur d’ordre, et reprise uniquement après repérage complémentaire et adaptation des mesures. L’empirisme est interdit : seuls des prélèvements analysés en laboratoire confirment ou infirment la présence d’amiante.',
            },
            {
              kind: 'encadre',
              variante: 'a-retenir',
              titre: 'Découverte fortuite',
              texte:
                'Matériau suspect découvert en cours de travaux ? Stop, baliser, alerter. Ne jamais « vérifier soi-même » en cassant ou grattant : c’est précisément ce geste qui libère les fibres.',
            },
          ],
          pointsCles: [
            'Consulter le repérage amiante (DTA) avant toute intervention d’avant 1997.',
            'Repérage spécifique obligatoire sur les parties concernées par les travaux.',
            'Découverte fortuite : arrêt, balisage, information, reprise après analyse.',
            'Seule une analyse de laboratoire confirme la présence d’amiante.',
          ],
        },
      ],
    },
    {
      id: 'amiante-m2',
      titre: 'Cadre réglementaire',
      lecons: [
        {
          id: 'amiante-m2-l1',
          titre: 'Repérage avant travaux et avant démolition',
          dureeMin: 12,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'Le Code du travail impose au maître d’ouvrage de faire réaliser un repérage amiante avant tous travaux dans un immeuble dont le permis de construire est antérieur au 1er juillet 1997 (sous-section 4). Ce repérage « avant travaux » est transmis aux entreprises : il conditionne le choix des procédés, la protection des opérateurs et l’organisation du chantier. Sans repérage, l’entreprise ne doit pas démarrer.',
            },
            {
              kind: 'paragraphe',
              texte:
                'Pour les opérations de démolition ou de rénovation lourde, le repérage est étendu à l’ensemble du bâtiment, y compris les parties cachées (doublages, gaines techniques, vide sanitaire), selon un référentiel normatif qui peut impliquer des sondages destructifs. Ce repérage exhaustif permet de purger l’amiante en amont, de dimensionner le budget de retrait et de sécuriser la phase de démolition proprement dite.',
            },
            {
              kind: 'encadre',
              variante: 'reglementation',
              titre: 'Textes de référence',
              texte:
                'Code du travail, art. R. 4412-94 et R. 1334-20 : repérage amiante avant travaux, à la charge du maître d’ouvrage, dans les immeubles dont le permis de construire est antérieur au 1er juillet 1997. Référentiel NF X 46-020 pour les repérages avant démolition.',
            },
          ],
          pointsCles: [
            'Repérage avant travaux : obligation du maître d’ouvrage, avant 1997.',
            'Avant démolition : repérage étendu à tout le bâtiment, parties cachées comprises.',
            'Sondages destructifs possibles pour lever les doutes.',
            'Sans repérage transmis, l’entreprise ne démarre pas.',
          ],
        },
        {
          id: 'amiante-m2-l2',
          titre: 'VLEP amiante et mesurages d’empoussièrement',
          dureeMin: 12,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'L’exposition à l’amiante se mesure en fibres par litre d’air (f/L), comptées au microscope optique selon une métrologie normalisée. La VLEP 8 heures est fixée à 10 f/L — soit 0,01 fibre par centimètre cube. Ce seuil, parmi les plus bas de tous les agents chimiques, illustre l’extrême toxicité des fibres : les concentrations tolérées sont infimes.',
            },
            {
              kind: 'paragraphe',
              texte:
                'Les mesurages d’empoussièrement rythment la vie d’un chantier amiante : mesurages de process en cours de travaux pour vérifier l’efficacité du confinement, mesurages aux postes pour évaluer l’exposition réelle des opérateurs, et mesurage final de restitution avant réoccupation des locaux. Ils sont réalisés par des organismes accrédités. Tout dépassement impose l’arrêt, l’analyse des causes et le renforcement des mesures avant reprise.',
            },
            {
              kind: 'encadre',
              variante: 'reglementation',
              titre: 'Valeurs clés',
              texte:
                'Code du travail, art. R. 4222-10 : VLEP 8 h amiante = 10 f/L (0,01 f/cm³). Arrêté du 15 août 2012 : métrologie des prélèvements et du comptage. Mesurage final de restitution obligatoire en fin de chantier de retrait.',
            },
          ],
          pointsCles: [
            'VLEP amiante : 10 f/L en moyenne sur 8 heures (0,01 f/cm³).',
            'Mesurages de process, de poste et de restitution par organisme accrédité.',
            'Dépassement = arrêt, analyse des causes, renforcement, reprise.',
            'Mesurage final de restitution obligatoire avant réoccupation.',
          ],
        },
      ],
    },
    {
      id: 'amiante-m3',
      titre: 'Procédures SS3 et SS4',
      lecons: [
        {
          id: 'amiante-m3-l1',
          titre: 'Sous-section 3 ou sous-section 4 : quel régime ?',
          dureeMin: 13,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'La réglementation distingue deux régimes d’intervention. La sous-section 4 (SS4) couvre les travaux de retrait et de confinement de l’amiante, ainsi que les travaux sur des matériaux amiantés : ce sont des chantiers « amiante » à part entière, réservés à des entreprises certifiées, avec confinement de zone, dépression et sas. La sous-section 3 (SS3) couvre les travaux sur des matériaux non amiantés mais susceptibles de contenir de l’amiante en faible quantité (perçage dans un mur, dépose de dalles de sol, interventions de maintenance).',
            },
            {
              kind: 'paragraphe',
              texte:
                'Les exigences de la SS3 sont adaptées au risque ponctuel : processus opérationnel écrit, équipements de protection, captage à la source, gestion des déchets, mais pas nécessairement un confinement complet. La frontière entre les deux régimes se détermine à partir du repérage et de la nature de l’intervention : dès qu’on attaque un matériau amianté friable ou qu’on réalise du retrait, on bascule en SS4 et ses obligations de certification.',
            },
            {
              kind: 'encadre',
              variante: 'a-retenir',
              titre: 'Question réflexe',
              texte:
                'Avant d’intervenir : « Est-ce que je retire ou confine de l’amiante (SS4), ou est-ce que je travaille un matériau qui pourrait en contenir (SS3) ? » La réponse détermine le régime juridique, les protections et les compétences exigées.',
            },
          ],
          pointsCles: [
            'SS4 : retrait/confinement d’amiante — entreprises certifiées obligatoires.',
            'SS3 : travaux sur matériaux susceptibles de contenir de l’amiante (maintenance).',
            'SS3 : processus opérationnel écrit, captage, EPI, déchets dédiés.',
            'Le repérage et la nature de l’intervention déterminent le régime applicable.',
          ],
        },
        {
          id: 'amiante-m3-l2',
          titre: 'Le processus opérationnel de retrait',
          dureeMin: 13,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'Tout chantier de retrait d’amiante suit une chorégraphie rigoureuse, décrite dans un mode opératoire validé avant le démarrage. La zone est d’abord vidée et protégée, puis confinée par des parois étanches maintenues en dépression par des extracteurs à filtration absolue. Le sas à trois compartiments (sale, intermédiaire, propre) devient la seule voie d’accès pour le personnel, le matériel et les déchets.',
            },
            {
              kind: 'paragraphe',
              texte:
                'Le retrait proprement dit privilégie l’humidification des matériaux pour plaquer les fibres, le démontage soigneux plutôt que la casse, et l’ensachage immédiat en double emballage étanche étiqueté. Les déchets transitent par le sas dédié. En fin de chantier : décontamination fine de la zone, retrait du confinement, nettoyage, puis mesurage de restitution par organisme accrédité. Aucune étape ne se saute, aucune ne s’improvise.',
            },
            {
              kind: 'encadre',
              variante: 'a-retenir',
              titre: 'Les 6 temps d’un retrait',
              texte:
                'Préparation et confinement → humidification → démontage soigneux → ensachage immédiat → décontamination et démontage du confinement → mesurage de restitution. La séquence est aussi importante que chacune de ses étapes.',
            },
          ],
          pointsCles: [
            'Mode opératoire écrit et validé avant tout démarrage.',
            'Confinement étanche en dépression, sas à trois compartiments.',
            'Humidification, démontage soigneux, ensachage double immédiat.',
            'Mesurage de restitution final : condition de levée de chantier.',
          ],
        },
        {
          id: 'amiante-m3-l3',
          titre: 'Certification, formation et rôles sur chantier SS4',
          dureeMin: 12,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'Les travaux de la sous-section 4 sont réservés aux entreprises titulaires d’une certification délivrée par un organisme accrédité, sur la base de référentiels qui exigent compétences, moyens matériels et système qualité. Cette certification est assortie de la formation réglementaire de chaque intervenant : opérateurs de chantier, encadrants techniques et chefs de chantier suivent des formations spécifiques, renouvelées périodiquement.',
            },
            {
              kind: 'paragraphe',
              texte:
                'Sur un chantier SS4, les rôles sont clairement distribués. L’opérateur exécute selon le mode opératoire et signale toute dérive. L’encadrant technique de chantier garantit la conformité du processus, anime les accueils de poste et gère les incidents. Le donneur d’ordre vérifie la certification de l’entreprise et valide le plan de retrait. En SS3, pas de certification d’entreprise, mais la formation des opérateurs aux risques amiante reste obligatoire.',
            },
            {
              kind: 'encadre',
              variante: 'reglementation',
              titre: 'Référentiels de certification',
              texte:
                'Code du travail, art. R. 4412-119 : certification obligatoire des entreprises de la sous-section 4. Arrêté du 8 mars 2013 : référentiels de certification. Articles R. 4412-96 et suivants : formations initiales et maintien des compétences des opérateurs et encadrants.',
            },
          ],
          pointsCles: [
            'SS4 : entreprise certifiée obligatoire, vérifiée par le donneur d’ordre.',
            'Formations réglementaires des opérateurs, encadrants et chefs de chantier.',
            'Encadrant technique de chantier : garant du processus opérationnel.',
            'SS3 : pas de certification, mais formation aux risques obligatoire.',
          ],
        },
      ],
    },
    {
      id: 'amiante-m4',
      titre: 'Confinement et protection des opérateurs',
      lecons: [
        {
          id: 'amiante-m4-l1',
          titre: 'Confinement, dépression et sas',
          dureeMin: 12,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'Le confinement empêche les fibres de quitter la zone de travail. Il combine des parois étanches (bâches polyane collées et recouvertes, doubles peaux sur les ouvrants), une dépression maintenue par des extracteurs à filtration absolue dont le débit assure le renouvellement d’air requis, et un sas à trois compartiments pour le personnel plus un sas spécifique pour les déchets et le matériel.',
            },
            {
              kind: 'paragraphe',
              texte:
                'La dépression se contrôle en continu : manomètres différentiels, alarmes de perte de dépression, vérification quotidienne des extracteurs et de leurs filtres. Une fuite dans le confinement ou un arrêt d’extraction impose l’arrêt immédiat des travaux : c’est toute la logique du dispositif qui s’effondre si l’air peut ressortir sans être filtré. Les mesurages de process aux abords de la zone vérifient l’absence de diffusion vers l’extérieur.',
            },
            {
              kind: 'encadre',
              variante: 'a-retenir',
              titre: 'Dépression = garde-fou',
              texte:
                'La dépression fait entrer l’air dans la zone au lieu d’en laisser sortir les fibres. Perte de dépression = arrêt immédiat. On ne « finit vite fait » jamais un chantier amiante sans extraction en service.',
            },
          ],
          pointsCles: [
            'Confinement : parois étanches + dépression par extraction à filtration absolue.',
            'Sas trois compartiments pour le personnel, sas dédié pour les déchets.',
            'Contrôle continu de la dépression : manomètres, alarmes, vérifications quotidiennes.',
            'Perte de dépression ou fuite = arrêt immédiat des travaux.',
          ],
        },
        {
          id: 'amiante-m4-l2',
          titre: 'EPI et décontamination du personnel',
          dureeMin: 12,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'L’opérateur amiante porte un ensemble complet : combinaison à usage unique de catégorie III type 5, appareil de protection respiratoire adapté au niveau d’empoussièrement prévisible (masque à ventilation assistée pour les chantiers de retrait, demi-masque P3 au minimum), gants, surbottes et cagoule. Les EPI sont adaptés à la morphologie : un masque mal ajusté ne protège pas.',
            },
            {
              kind: 'paragraphe',
              texte:
                'La décontamination suit un protocole strict à la sortie de zone : aspiration de la combinaison avant de quitter l’aire de travail, passage par le compartiment sale où la tenue est retirée et ensachée comme déchet amianté, douche obligatoire dans le compartiment intermédiaire, puis réhabillage en zone propre. Aucun EPI souillé ne franchit la ligne propre. Manger, boire, fumer, téléphoner : uniquement après décontamination complète, en zone propre.',
            },
            {
              kind: 'encadre',
              variante: 'reglementation',
              titre: 'Obligations d’équipement',
              texte:
                'Code du travail, art. R. 4412-103 : mise à disposition gratuite d’EPI adaptés et de moyens de décontamination avec douche pour les travaux de la sous-section 4. Le non-respect du passage au sas et à la douche est une faute de prévention grave.',
            },
          ],
          pointsCles: [
            'Combinaison type 5, APR P3 ou ventilation assistée, gants, surbottes, cagoule.',
            'EPI ajustés à la morphologie : un masque mal étanche ne protège pas.',
            'Décontamination : aspiration, retrait en zone sale, douche, réhabillage en zone propre.',
            'Aucun EPI souillé ne franchit la ligne propre.',
          ],
        },
      ],
    },
    {
      id: 'amiante-m5',
      titre: 'Déchets amiantés et suivi',
      lecons: [
        {
          id: 'amiante-m5-l1',
          titre: 'Gestion des déchets d’amiante',
          dureeMin: 13,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'Les déchets d’amiante se répartissent en deux grandes filières. Les déchets d’amiante friable (flocages, calorifugeages, faux plafonds) partent en installation de stockage de déchets dangereux (ISDD) : double emballage étanche, grands sacs ou big-bags doublés, étiquetage « amiante » normalisé. Les déchets d’amiante lié à des matériaux inertes (fibrociment en bon état, non fragmenté) peuvent rejoindre des installations dédiées de stockage de déchets non dangereux, avec conditionnement adapté.',
            },
            {
              kind: 'paragraphe',
              texte:
                'Sur chantier, les règles sont strictes : ensachage immédiat au fil du retrait, humidification préalable, interdiction de tout compactage ou transfert de sac en sac, passage par le sas à déchets, zone de stockage temporaire étanche et signalée. La traçabilité repose sur le bordereau de suivi des déchets d’amiante (BSDA), conservé et archivé. Le producteur reste responsable de ses déchets jusqu’à leur élimination finale.',
            },
            {
              kind: 'encadre',
              variante: 'reglementation',
              titre: 'Traçabilité amiante',
              texte:
                'Code de l’environnement : les déchets d’amiante sont des déchets dangereux soumis au bordereau de suivi des déchets d’amiante (BSDA). Arrêtés interministériels : conditions d’acceptation en ISDND dédiée (amiante lié) et en ISDD (amiante friable).',
            },
          ],
          pointsCles: [
            'Amiante friable → ISDD ; amiante lié inerte → filière ISDND dédiée.',
            'Double emballage étanche, étiquetage normalisé, ensachage immédiat.',
            'Jamais de compactage ni de transvasement des sacs.',
            'BSDA obligatoire : responsabilité du producteur jusqu’à l’élimination finale.',
          ],
        },
        {
          id: 'amiante-m5-l2',
          titre: 'Suivi médical et traçabilité des expositions',
          dureeMin: 12,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'Compte tenu de la latence des pathologies, la traçabilité des expositions à l’amiante est un enjeu de santé publique à long terme. Chaque exposition professionnelle est consignée dans la fiche d’exposition aux risques professionnels (FERP) du dossier médical du salarié, qui mentionne les postes occupés, les périodes et les mesurages d’empoussièrement associés.',
            },
            {
              kind: 'paragraphe',
              texte:
                'Le suivi médical se prolonge après la carrière : le suivi post-professionnel permet aux travailleurs exposés de bénéficier d’une surveillance médicale après leur départ de l’entreprise. Les salariés ayant été exposés peuvent également être inscrits sur la liste de retraite anticipée pour les travailleurs de l’amiante et solliciter le FIVA (Fonds d’indemnisation des victimes de l’amiante) en cas de maladie reconnue. Pour l’employeur, tenir à jour ces dossiers est une obligation autant qu’une protection juridique.',
            },
            {
              kind: 'encadre',
              variante: 'a-retenir',
              titre: '50 ans de mémoire',
              texte:
                'Les fiches d’exposition et les mesurages se conservent 50 ans. Un document bien archivé aujourd’hui est la preuve qui protégera un salarié — ou disculpera une entreprise — dans plusieurs décennies.',
            },
          ],
          pointsCles: [
            'FERP : fiche d’exposition consignant postes, périodes et mesurages.',
            'Suivi post-professionnel après le départ de l’entreprise.',
            'Retraite anticipée amiante et FIVA : dispositifs d’indemnisation des victimes.',
            'Conservation des documents d’exposition : 50 ans.',
          ],
        },
      ],
    },
    {
      id: 'amiante-m6',
      titre: 'Expertise retrait : plan de travail et mesurages',
      lecons: [
        {
          id: 'amiante-m6-l1',
          titre: 'Plan de retrait et mode opératoire détaillé',
          dureeMin: 14,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'Le plan de retrait est le document contractuel qui décrit l’intégralité du chantier : périmètre des travaux, matériaux concernés d’après le repérage, organisation du confinement, mode opératoire, moyens humains et matériels, planning, gestion des déchets, mesurages prévus. Il est établi par l’entreprise certifiée et validé par le donneur d’ordre avant tout démarrage. C’est la constitution du chantier : ce qui n’y figure pas ne se fait pas.',
            },
            {
              kind: 'paragraphe',
              texte:
                'Le mode opératoire détaille, geste par geste, chaque phase : montage du confinement, vérification de la dépression, techniques de retrait matériau par matériau, procédures de sas, conduite en cas d’incident (perte de dépression, déchirure de confinement, blessure d’un opérateur). Un bon mode opératoire anticipe les aléas : il décrit les décisions à prendre avant que la situation ne se présente. Toute modification en cours de chantier est tracée et re-validée.',
            },
            {
              kind: 'encadre',
              variante: 'a-retenir',
              titre: 'Le plan pilote le chantier',
              texte:
                'Plan de retrait validé = référence unique. En cas d’écart entre le terrain et le document, on arrête et on fait évoluer le document — jamais l’inverse. L’improvisation est le premier ennemi d’un chantier amiante.',
            },
          ],
          pointsCles: [
            'Plan de retrait : document contractuel validé avant démarrage.',
            'Mode opératoire : gestes, procédures de sas, conduites en cas d’incident.',
            'Anticiper les aléas par écrit plutôt qu’improviser sur zone.',
            'Toute modification en cours de chantier est tracée et re-validée.',
          ],
        },
        {
          id: 'amiante-m6-l2',
          titre: 'Mesurages d’empoussièrement et restitution',
          dureeMin: 14,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'La stratégie de mesurages d’un chantier amiante est un système complet : mesurages de process quotidiens aux abords du confinement et en sortie d’extraction pour détecter toute fuite, mesurages individuels aux postes pour évaluer l’exposition des opérateurs et valider le niveau de protection respiratoire, et mesurage final de restitution, réalisé après nettoyage complet et retrait du confinement.',
            },
            {
              kind: 'paragraphe',
              texte:
                'Le mesurage de restitution obéit à un protocole exigeant : prélèvements en nombre suffisant selon la surface, comptage au microscope électronique pour les configurations à faible empoussièrement attendu, seuils de conformité exigeants (inférieurs à 5 f/L). Un résultat non conforme impose un nouveau cycle nettoyage-mesurage. Le procès-verbal de restitution, une fois conforme, lève le confinement et autorise la réoccupation : c’est le document qui clôt juridiquement le chantier.',
            },
            {
              kind: 'encadre',
              variante: 'reglementation',
              titre: 'Seuils de restitution',
              texte:
                'Arrêté du 15 août 2012 : protocoles de mesurage et seuils de conformité pour la restitution (< 5 f/L au microscope électronique pour les chantiers de retrait). Code du travail, art. R. 4412-27 : mesurages par organismes accrédités.',
            },
          ],
          pointsCles: [
            'Trois familles de mesurages : process, postes, restitution.',
            'Mesurage final : protocole normalisé, seuil < 5 f/L.',
            'Résultat non conforme = nouveau cycle nettoyage + mesurage.',
            'Le procès-verbal de restitution clôt juridiquement le chantier.',
          ],
        },
      ],
    },
  ],

  /* ---------------------------------------------------------------- */
  /* QCM — 20 fondamentales + 6 intermédiaires + 6 expertes            */
  /* ---------------------------------------------------------------- */
  qcmFondamentales: [
    {
      id: 'amiante-f01',
      categorie: 'SANTÉ',
      question: 'Quel délai sépare généralement l’exposition à l’amiante de l’apparition de la maladie ?',
      options: ['Quelques jours', '6 à 12 mois', '20 à 40 ans', 'Plus de 60 ans'],
      reponse: 2,
      explication:
        'Les pathologies liées à l’amiante (asbestose, cancers, mésothéliome) ont une latence de 20 à 40 ans : une exposition aujourd’hui peut se déclarer en maladie des décennies plus tard.',
    },
    {
      id: 'amiante-f02',
      categorie: 'RÉGLEMENTATION',
      question: 'En quelle année l’amiante a-t-il été interdit en France ?',
      options: ['1977', '1988', '1997', '2006'],
      reponse: 2,
      explication:
        'L’amiante est interdit en France depuis le 1er janvier 1997. Tout bâtiment dont le permis de construire est antérieur au 1er juillet 1997 peut en contenir.',
    },
    {
      id: 'amiante-f03',
      categorie: 'REPÉRAGE',
      question: 'Pour quels bâtiments le repérage amiante avant travaux est-il obligatoire ?',
      options: [
        'Tous les bâtiments sans exception',
        'Ceux dont le permis de construire est antérieur au 1er juillet 1997',
        'Uniquement les usines',
        'Uniquement les bâtiments publics',
      ],
      reponse: 1,
      explication:
        'Le repérage avant travaux est obligatoire dans les immeubles dont le permis de construire est antérieur au 1er juillet 1997 (Code du travail, art. R. 4412-94).',
    },
    {
      id: 'amiante-f04',
      categorie: 'SANTÉ',
      question: 'Quelle maladie est spécifiquement associée à l’exposition à l’amiante ?',
      options: ['Le saturnisme', 'Le mésothéliome', 'La silicose', 'L’asthme professionnel'],
      reponse: 1,
      explication:
        'Le mésothéliome, cancer de la plèvre, est quasi spécifiquement lié à l’amiante. Il n’existe pas de seuil d’exposition sans risque pour cette pathologie.',
    },
    {
      id: 'amiante-f05',
      categorie: 'RISQUE',
      question: 'Quels matériaux amiantés présentent le risque le plus élevé ?',
      options: [
        'Les plaques de fibrociment en bon état',
        'Les flocages, calorifugeages et faux plafonds',
        'Les dalles de sol vinyle-amiante',
        'Les conduites d’eau enterrées',
      ],
      reponse: 1,
      explication:
        'Flocages, calorifugeages et faux plafonds sont des matériaux friables : ils libèrent des fibres au moindre contact, sans même être travaillés.',
    },
    {
      id: 'amiante-f06',
      categorie: 'RÉGLEMENTATION',
      question: 'Quelle est la VLEP 8 heures de l’amiante ?',
      options: ['100 f/L', '50 f/L', '10 f/L', '1 f/L'],
      reponse: 2,
      explication:
        'La VLEP 8 h amiante est de 10 fibres par litre (0,01 f/cm³) — un seuil extrêmement bas qui illustre la toxicité des fibres.',
    },
    {
      id: 'amiante-f07',
      categorie: 'RISQUE',
      question: 'Que faire en cas de découverte fortuite d’un matériau suspect en cours de travaux ?',
      options: [
        'Casser un échantillon pour vérifier',
        'Continuer prudemment en portant un masque',
        'Arrêter, baliser, alerter et attendre une analyse',
        'Jeter le matériau aux gravats',
      ],
      reponse: 2,
      explication:
        'Conduite immuable : arrêt immédiat dans la zone, balisage, information du donneur d’ordre, reprise uniquement après repérage complémentaire et adaptation des mesures.',
    },
    {
      id: 'amiante-f08',
      categorie: 'PROCÉDURES',
      question: 'Que couvre la sous-section 4 (SS4) ?',
      options: [
        'Les travaux de peinture courante',
        'Les travaux de retrait ou de confinement de l’amiante',
        'Les travaux de plomberie sanitaire',
        'Les travaux de terrassement',
      ],
      reponse: 1,
      explication:
        'La SS4 couvre le retrait et le confinement de l’amiante : chantiers réservés aux entreprises certifiées, avec confinement, dépression et sas.',
    },
    {
      id: 'amiante-f09',
      categorie: 'PROCÉDURES',
      question: 'Que couvre la sous-section 3 (SS3) ?',
      options: [
        'Les travaux sur matériaux non amiantés pouvant contenir de l’amiante',
        'Uniquement les démolitions complètes',
        'Les travaux neufs après 1997',
        'Les études de bureau',
      ],
      reponse: 0,
      explication:
        'La SS3 concerne les interventions sur des matériaux susceptibles de contenir de l’amiante (perçage, dépose, maintenance) : processus opérationnel, captage, EPI et déchets dédiés.',
    },
    {
      id: 'amiante-f10',
      categorie: 'CONFINEMENT',
      question: 'Combien de compartiments compte le sas de décontamination du personnel ?',
      options: ['Un', 'Deux', 'Trois', 'Cinq'],
      reponse: 2,
      explication:
        'Le sas à trois compartiments (sale, intermédiaire avec douche, propre) est la seule voie d’entrée et de sortie du personnel sur un chantier SS4.',
    },
    {
      id: 'amiante-f11',
      categorie: 'CONFINEMENT',
      question: 'Pourquoi maintient-on la zone confinée en dépression ?',
      options: [
        'Pour accélérer le séchage',
        'Pour que l’air entre dans la zone au lieu d’en laisser sortir les fibres',
        'Pour réduire le bruit',
        'Pour économiser l’électricité',
      ],
      reponse: 1,
      explication:
        'La dépression crée un flux d’air entrant : l’air vicié est aspiré par les extracteurs à filtration absolue et les fibres ne peuvent pas diffuser vers l’extérieur.',
    },
    {
      id: 'amiante-f12',
      categorie: 'PROTECTION INDIVIDUELLE',
      question: 'Quel type de combinaison porte un opérateur de retrait amiante ?',
      options: [
        'Combinaison de travail en coton',
        'Combinaison à usage unique catégorie III type 5',
        'Simple gilet haute visibilité',
        'Tablier de plomb',
      ],
      reponse: 1,
      explication:
        'La combinaison catégorie III type 5 (protection contre les particules solides en suspension) est à usage unique : elle est retirée et ensachée comme déchet amianté en sortie de zone.',
    },
    {
      id: 'amiante-f13',
      categorie: 'TECHNIQUES',
      question: 'Quelle technique limite l’émission de fibres pendant le retrait ?',
      options: [
        'La casse rapide des matériaux',
        'L’humidification des matériaux et le démontage soigneux',
        'Le soufflage à l’air comprimé',
        'Le brûlage sur place',
      ],
      reponse: 1,
      explication:
        'Humidifier plaque les fibres sur le matériau ; démonter soigneusement plutôt que casser limite la fragmentation. L’ensachage est immédiat, en double emballage.',
    },
    {
      id: 'amiante-f14',
      categorie: 'DÉCHETS',
      question: 'Comment les déchets d’amiante friable sont-ils éliminés ?',
      options: [
        'En décharge publique',
        'En installation de stockage de déchets dangereux (ISDD)',
        'En filière classique BTP',
        'Par incinération en chaufferie',
      ],
      reponse: 1,
      explication:
        'Les déchets d’amiante friable partent en ISDD, en double emballage étanche étiqueté, avec bordereau de suivi des déchets d’amiante (BSDA).',
    },
    {
      id: 'amiante-f15',
      categorie: 'DÉCHETS',
      question: 'Quel document assure la traçabilité des déchets d’amiante ?',
      options: [
        'Le bon de commande',
        'Le BSDA (bordereau de suivi des déchets d’amiante)',
        'Le registre de sécurité',
        'Le carnet d’appels',
      ],
      reponse: 1,
      explication:
        'Le BSDA suit chaque déchet d’amiante du chantier jusqu’à l’installation d’élimination. Le producteur reste responsable de ses déchets jusqu’à l’élimination finale.',
    },
    {
      id: 'amiante-f16',
      categorie: 'CONFINEMENT',
      question: 'Que faire en cas de perte de dépression dans une zone confinée ?',
      options: [
        'Finir rapidement l’opération en cours',
        'Arrêter immédiatement les travaux et corriger',
        'Ouvrir une fenêtre pour compenser',
        'Ignorer si les opérateurs portent des masques',
      ],
      reponse: 1,
      explication:
        'Sans dépression, l’air peut ressortir non filtré : le confinement perd sa fonction. Arrêt immédiat, correction, vérification, puis reprise.',
    },
    {
      id: 'amiante-f17',
      categorie: 'HYGIÈNE',
      question: 'Où un opérateur peut-il manger ou boire pendant un chantier amiante ?',
      options: [
        'Dans la zone confinée s’il est rapide',
        'Dans le compartiment sale du sas',
        'En zone propre, après décontamination complète et douche',
        'Nulle part sur le site',
      ],
      reponse: 2,
      explication:
        'Manger, boire ou fumer n’est possible qu’en zone propre, après décontamination complète (retrait de la tenue, douche). Jamais en zone souillée ni dans le sas.',
    },
    {
      id: 'amiante-f18',
      categorie: 'MESURAGES',
      question: 'Quel mesurage autorise la réoccupation des locaux après un chantier de retrait ?',
      options: [
        'Le mesurage de process',
        'Le mesurage final de restitution',
        'Le relevé météo du chantier',
        'Le contrôle d’humidité des murs',
      ],
      reponse: 1,
      explication:
        'Le mesurage final de restitution, réalisé par un organisme accrédité après nettoyage et retrait du confinement, conditionne la levée du chantier et la réoccupation.',
    },
    {
      id: 'amiante-f19',
      categorie: 'RÉGLEMENTATION',
      question: 'Qui doit vérifier la certification de l’entreprise de retrait amiante ?',
      options: ['Le donneur d’ordre', 'Le voisinage', 'L’assureur', 'Personne'],
      reponse: 0,
      explication:
        'Le donneur d’ordre vérifie la certification SS4 de l’entreprise et valide le plan de retrait avant le démarrage des travaux.',
    },
    {
      id: 'amiante-f20',
      categorie: 'SANTÉ',
      question: 'Quel document trace les expositions professionnelles à l’amiante d’un salarié ?',
      options: [
        'Le bulletin de paie',
        'La fiche d’exposition aux risques professionnels (FERP)',
        'Le contrat de travail',
        'Le badge de chantier',
      ],
      reponse: 1,
      explication:
        'La FERP, versée au dossier médical, consigne postes, périodes d’exposition et mesurages. Elle ouvre notamment droit au suivi post-professionnel.',
    },
  ],
  qcmIntermediaires: [
    {
      id: 'amiante-i01',
      categorie: 'MESURAGES',
      question: 'Qui réalise les mesurages d’empoussièrement amiante ?',
      options: [
        'L’opérateur de chantier',
        'Un organisme accrédité',
        'Le client final',
        'Le fournisseur des bâches',
      ],
      reponse: 1,
      explication:
        'Tous les mesurages réglementaires (process, postes, restitution) sont réalisés par des organismes accrédités, selon la métrologie normalisée de l’arrêté du 15 août 2012.',
    },
    {
      id: 'amiante-i02',
      categorie: 'DÉCHETS',
      question: 'Où peuvent être dirigés les déchets de fibrociment en bon état, non fragmenté ?',
      options: [
        'En filière ISDND dédiée à l’amiante lié à des matériaux inertes',
        'En décharge sauvage',
        'En recyclage classique du béton',
        'En réemploi direct',
      ],
      reponse: 0,
      explication:
        'L’amiante lié à des matériaux inertes (fibrociment en bon état) peut rejoindre des installations ISDND dédiées ; l’amiante friable part obligatoirement en ISDD.',
    },
    {
      id: 'amiante-i03',
      categorie: 'PROCÉDURES',
      question: 'Quel document décrit geste par geste un chantier SS4 ?',
      options: [
        'Le mode opératoire validé dans le plan de retrait',
        'Le menu du réfectoire',
        'Le devis commercial',
        'Le registre du personnel',
      ],
      reponse: 0,
      explication:
        'Le mode opératoire, partie du plan de retrait validé par le donneur d’ordre, détaille chaque phase : confinement, retrait, sas, déchets, conduites en cas d’incident.',
    },
    {
      id: 'amiante-i04',
      categorie: 'RÉGLEMENTATION',
      question: 'Combien de temps se conservent les documents d’exposition à l’amiante ?',
      options: ['1 an', '5 ans', '10 ans', '50 ans'],
      reponse: 3,
      explication:
        'Fiches d’exposition et mesurages se conservent 50 ans, en cohérence avec la latence de 20 à 40 ans des pathologies liées à l’amiante.',
    },
    {
      id: 'amiante-i05',
      categorie: 'CONFINEMENT',
      question: 'Comment vérifie-t-on l’absence de fuite d’un confinement en cours de chantier ?',
      options: [
        'À l’œil nu une fois par semaine',
        'Par mesurages de process quotidiens aux abords et en sortie d’extraction',
        'Au toucher des bâches',
        'Par sondage téléphonique',
      ],
      reponse: 1,
      explication:
        'Les mesurages de process, réalisés quotidiennement aux abords du confinement et en sortie d’extraction, détectent toute diffusion de fibres vers l’extérieur.',
    },
    {
      id: 'amiante-i06',
      categorie: 'SANTÉ',
      question: 'Quel dispositif indemnise les victimes de maladies liées à l’amiante ?',
      options: ['Le FIVA', 'La Sécurité sociale étudiante', 'Le fonds de garantie automobile', 'La CAF'],
      reponse: 0,
      explication:
        'Le FIVA (Fonds d’indemnisation des victimes de l’amiante) indemnise les victimes de maladies reconnues. Les travailleurs exposés peuvent aussi relever de la retraite anticipée amiante.',
    },
  ],
  qcmExpertes: [
    {
      id: 'amiante-e01',
      categorie: 'MESURAGES',
      question:
        'Quel seuil de conformité s’applique au mesurage de restitution d’un chantier de retrait ?',
      options: ['< 100 f/L', '< 25 f/L', '< 5 f/L au microscope électronique', '< 0,5 mg/m³'],
      reponse: 2,
      explication:
        'La restitution exige un empoussièrement inférieur à 5 f/L, compté au microscope électronique — une exigence bien plus stricte que la VLEP de 10 f/L.',
    },
    {
      id: 'amiante-e02',
      categorie: 'PROCÉDURES',
      question: 'Qui garantit la conformité du processus opérationnel sur un chantier SS4 ?',
      options: [
        'L’encadrant technique de chantier',
        'Le premier opérateur arrivé',
        'Le client final',
        'Le livreur de matériel',
      ],
      reponse: 0,
      explication:
        'L’encadrant technique de chantier, formé spécifiquement, anime les accueils de poste, contrôle le respect du mode opératoire et gère les incidents.',
    },
    {
      id: 'amiante-e03',
      categorie: 'PROCÉDURES',
      question: 'Comment distingue-t-on SS3 et SS4 en pratique ?',
      options: [
        'Par la couleur des bâches',
        'Par la nature de l’intervention : retrait/confinement (SS4) vs travail sur matériau susceptible d’en contenir (SS3)',
        'Par la météo du jour',
        'Par l’ancienneté du chef de chantier',
      ],
      reponse: 1,
      explication:
        'Dès qu’on retire ou confine de l’amiante, ou qu’on attaque un matériau amianté friable : SS4, certification obligatoire. Intervention ponctuelle sur matériau suspect : SS3.',
    },
    {
      id: 'amiante-e04',
      categorie: 'MESURAGES',
      question: 'Un mesurage de restitution est non conforme. Quelle est la procédure ?',
      options: [
        'Réoccuper quand même, le chantier est terminé',
        'Nouveau cycle nettoyage complet puis nouveau mesurage',
        'Multiplier le résultat par deux',
        'Changer de couleur de rubalise',
      ],
      reponse: 1,
      explication:
        'Tout résultat non conforme impose un nouveau cycle nettoyage approfondi + mesurage. La zone reste confinée et interdite jusqu’à conformité du procès-verbal.',
    },
    {
      id: 'amiante-e05',
      categorie: 'CONFINEMENT',
      question: 'Quelle configuration de sas est requise sur un chantier SS4 ?',
      options: [
        'Un simple rideau de porte',
        'Un sas trois compartiments pour le personnel et un sas dédié aux déchets',
        'Un couloir balisé au sol',
        'Aucun sas si les opérateurs sont rapides',
      ],
      reponse: 1,
      explication:
        'Personnel : sas trois compartiments (sale / douche / propre). Déchets et matériel : sas spécifique. Les deux voies sont séparées pour éviter les contaminations croisées.',
    },
    {
      id: 'amiante-e06',
      categorie: 'RÉGLEMENTATION',
      question: 'Que doit contenir le plan de retrait validé avant démarrage ?',
      options: [
        'Uniquement le prix des travaux',
        'Périmètre, confinement, mode opératoire, moyens, déchets, mesurages et planning',
        'La liste des fournisseurs du client',
        'Les photos du bâtiment avant travaux',
      ],
      reponse: 1,
      explication:
        'Le plan de retrait est la constitution du chantier : périmètre d’après le repérage, organisation du confinement, mode opératoire, moyens, gestion des déchets, stratégie de mesurages.',
    },
  ],
}
