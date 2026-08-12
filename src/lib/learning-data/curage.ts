import type { ThemeContent } from './types'

/* ------------------------------------------------------------------ */
/* Curage & Démolition — modules 1-4 (Essentiel), +5 (Complet), +6 (Premium) */
/* ------------------------------------------------------------------ */

export const CURAGE: ThemeContent = {
  themeId: 'curage',
  modules: [
    {
      id: 'curage-m1',
      titre: 'Préparer l’opération',
      lecons: [
        {
          id: 'curage-m1-l1',
          titre: 'Les diagnostics préalables : amiante, plomb, PEMD',
          dureeMin: 12,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'Aucune démolition ne démarre sans diagnostics. Le repérage amiante avant démolition, étendu à l’ensemble du bâtiment et aux parties cachées, identifie les matériaux à retirer en phase de purge. Le repérage plomb complète le dispositif pour les bâtiments anciens. Ces documents conditionnent le phasage : on dépollue avant de démolir, jamais l’inverse.',
            },
            {
              kind: 'paragraphe',
              texte:
                'Le diagnostic PEMD — Produits, Équipements, Matériaux, Déchets — est le réflexe le plus récent et le plus stratégique : obligatoire pour les démolitions significatives, il inventorie tous les matériaux du bâtiment, quantifie les gisements (béton, bois, métaux, plâtre, équipements techniques) et identifie le potentiel de réemploi et de recyclage. C’est la feuille de route du tri et de la valorisation : sans PEMD, pas de déconstruction performante.',
            },
            {
              kind: 'encadre',
              variante: 'reglementation',
              titre: 'Textes de référence',
              texte:
                'Code du travail, art. R. 4412-94 : repérage amiante avant travaux. Code de l’environnement, art. L. 541-38 : diagnostic PEMD obligatoire avant démolition ou rénovation lourde, avec seuils définis par arrêté. Code de la construction : repérage plomb pour les bâtiments d’avant 1949.',
            },
          ],
          pointsCles: [
            'Repérage amiante exhaustif avant démolition, parties cachées comprises.',
            'Repérage plomb pour les bâtiments d’avant 1949.',
            'Diagnostic PEMD : inventaire des matériaux et gisements de réemploi.',
            'Phasage fondamental : dépolluer avant de démolir.',
          ],
        },
        {
          id: 'curage-m1-l2',
          titre: 'Étude de stabilité et phasage des travaux',
          dureeMin: 12,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'Démolir, c’est modifier l’équilibre d’une structure conçue pour rester debout. L’étude de stabilité, menée par un bureau d’études structures, analyse comment l’ouvrage se comporte à chaque phase de sa déconstruction : quels éléments porteurs peuvent être retirés, dans quel ordre, avec quels étaiements préalables. C’est le document qui empêche l’effondrement intempestif — la première cause d’accidents mortels en démolition.',
            },
            {
              kind: 'paragraphe',
              texte:
                'Le phasage traduit l’étude en séquence de chantier : purge des polluants, curage des éléments non structurels, démolition structurelle de haut en bas, gestion des évacuations de gravats. Chaque phase pose ses propres risques et ses propres mesures. La règle fondamentale : on démolit dans l’ordre inverse de la construction, en commençant par le haut, sans jamais saper un élément porteur avant d’avoir repris ses charges.',
            },
            {
              kind: 'encadre',
              variante: 'a-retenir',
              titre: 'L’ordre inverse de la construction',
              texte:
                'On démolit comme on a construit, à l’envers : du haut vers le bas, du non-porteur vers le porteur, avec étaiement avant toute reprise de charge. L’étude de stabilité fixe cet ordre — elle ne se négocie pas.',
            },
          ],
          pointsCles: [
            'Étude de stabilité par bureau d’études : obligatoire avant démolition structurelle.',
            'Effondrement intempestif : premier risque mortel de la démolition.',
            'Phasage : purge → curage → démolition structurelle de haut en bas.',
            'Jamais de sapement d’un élément porteur sans reprise de charges.',
          ],
        },
        {
          id: 'curage-m1-l3',
          titre: 'Le plan de démolition',
          dureeMin: 11,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'Le plan de démolition rassemble en un document unique tout ce qui pilote l’opération : résultats des diagnostics, étude de stabilité, phasage détaillé, techniques retenues, engins et matériels, plan de circulation des engins et de gestion des gravats, mesures de prévention, gestion des déchets avec leurs filières. C’est le référentiel commun du maître d’ouvrage, de l’entreprise et des contrôleurs.',
            },
            {
              kind: 'paragraphe',
              texte:
                'Un bon plan anticipe les interfaces : voisinage (horaires, poussières, vibrations), réseaux (consignation électrique, gaz, eau avant démarrage), voirie (protection ou occupation du domaine public), coexistence avec d’autres chantiers. Il définit aussi les arrêts d’étape : points de contrôle formalisés entre phases — fin de purge validée, stabilité vérifiée avant démolition structurelle — où l’on ne continue qu’après validation écrite.',
            },
            {
              kind: 'encadre',
              variante: 'a-retenir',
              titre: 'Les arrêts d’étape',
              texte:
                'Entre chaque phase critique, un arrêt d’étape : on vérifie, on documente, on valide, puis on continue. Fin de purge validée avant démolition, stabilité vérifiée avant retrait de porteurs. C’est la discipline qui distingue une démolition d’une catastrophe.',
            },
          ],
          pointsCles: [
            'Plan de démolition : document unique, référentiel de tous les acteurs.',
            'Interfaces anticipées : voisinage, réseaux, voirie, coactivité.',
            'Consignation des réseaux (électricité, gaz, eau) avant tout démarrage.',
            'Arrêts d’étape documentés entre phases critiques.',
          ],
        },
      ],
    },
    {
      id: 'curage-m2',
      titre: 'Sécuriser le chantier',
      lecons: [
        {
          id: 'curage-m2-l1',
          titre: 'Périmètre, balisage et coactivité',
          dureeMin: 11,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'Le périmètre de sécurité d’une démolition est dimensionné par les chutes d’objets et les projections : hauteur de l’ouvrage, techniques employées, présence d’engins. Il est matérialisé par des clôtures rigides continues, signalé jour et nuit, et doté d’accès contrôlés. Toute personne extérieure au chantier — riverains, passants, autres entreprises — doit être physiquement empêchée d’entrer dans la zone de danger.',
            },
            {
              kind: 'paragraphe',
              texte:
                'La coactivité est le second défi : engins de démolition, camions d’évacuation, opérateurs au sol partagent le même espace. Le plan de circulation sépare les flux piétons et engins, un coordinateur de chantier arbitre les séquences, et les opérateurs au sol portent les équipements de haute visibilité. La règle absolue : aucun piéton dans le rayon d’action d’un engin en travail — la majorité des accidents graves de démolition sont des collisions engin-piéton.',
            },
            {
              kind: 'encadre',
              variante: 'a-retenir',
              titre: 'Le rayon d’action, une zone interdite',
              texte:
                'Tant qu’un engin travaille, son rayon d’action — bras déployé compris — est interdit à tout piéton. Pas d’exception, pas de « deux secondes » : les collisions engin-piéton dominent la statistique des accidents graves en démolition.',
            },
          ],
          pointsCles: [
            'Périmètre dimensionné par les chutes d’objets : clôtures rigides, signalisation J/N.',
            'Accès contrôlés : aucun tiers dans la zone de danger.',
            'Plan de circulation séparant flux piétons et engins.',
            'Règle absolue : aucun piéton dans le rayon d’action d’un engin.',
          ],
        },
        {
          id: 'curage-m2-l2',
          titre: 'Risques spécifiques : chute, ensevelissement, réseaux',
          dureeMin: 12,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'Trois risques dominent la sinistralité du curage-démolition. La chute de hauteur : planchers affaiblis, trémies ouvertes, bords de dalles non protégés — d’où garde-corps maintenus jusqu’au dernier moment, filets, et harnais lorsque les protections collectives sont impossibles. L’ensevelissement : murs instables, gravats accumulés, tranchées non blindées — d’où l’étude de stabilité actualisée et l’interdiction de stocker des gravats sur des planchers non vérifiés.',
            },
            {
              kind: 'paragraphe',
              texte:
                'Le troisième risque est invisible : les réseaux enterrés ou apparents. Une canalisation de gaz sectionnée, un câble électrique encore sous tension, une conduite d’eau crevée qui sappe un terrain : les accidents de réseaux sont violents et soudains. La prévention est administrative autant que technique : déclarations de projet de travaux (DT), demandes d’intention de commencement de travaux (DICT), plans des réseaux, marquage-piquetage au sol et consignation avant démarrage.',
            },
            {
              kind: 'encadre',
              variante: 'reglementation',
              titre: 'Anti-endommagement des réseaux',
              texte:
                'Code de l’environnement, art. L. 554-1 et suivants : déclaration de projet de travaux (DT) et déclaration d’intention de commencement de travaux (DICT) obligatoires, avec marquage-piquetage des réseaux avant travaux.',
            },
          ],
          pointsCles: [
            'Chute de hauteur : garde-corps maintenus, trémies protégées, harnais en dernier recours.',
            'Ensevelissement : pas de stockage de gravats sur planchers non vérifiés.',
            'Réseaux : DT, DICT, marquage-piquetage et consignation avant travaux.',
            'Protection collective d’abord, harnais seulement si collective impossible.',
          ],
        },
      ],
    },
    {
      id: 'curage-m3',
      titre: 'Techniques de curage et de démolition',
      lecons: [
        {
          id: 'curage-m3-l1',
          titre: 'Le curage sélectif méthodique',
          dureeMin: 12,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'Le curage est la dépose méthodique de tout ce qui n’est pas structurel : menuiseries, cloisons, plafonds, réseaux techniques, équipements, revêtements. Mené avec soin, il prépare la démolition structurelle tout en maximisant la qualité du tri : un curage sélectif sépare les matériaux à la source — bois, métaux, plâtre, équipements électriques — et alimente directement les filières de réemploi et de recyclage.',
            },
            {
              kind: 'paragraphe',
              texte:
                'La méthode fait la différence entre déconstruction et saccage : dépose dans l’ordre inverse du montage, démontage plutôt que casse, évacuation au fil de l’eau pour ne pas accumuler sur les planchers, zone de tri aménagée à chaque niveau ou à pied d’immeuble. Le curage sélectif coûte du temps au démontage et en économise au tri et à l’enlèvement — tout en valorisant des matériaux que la casse rend irrécupérables.',
            },
            {
              kind: 'encadre',
              variante: 'a-retenir',
              titre: 'Curage = qualité du tri',
              texte:
                'Le tri se gagne au moment de la dépose, pas à la benne. Un matériau démonté proprement et déposé dans le bon flux vaut de l’argent ; le même matériau cassé et mélangé coûte de l’argent à éliminer.',
            },
          ],
          pointsCles: [
            'Curage : dépose de tout le non-structurel, dans l’ordre inverse du montage.',
            'Démontage plutôt que casse : condition du réemploi et du recyclage.',
            'Évacuation au fil de l’eau : pas d’accumulation sur les planchers.',
            'Le tri se joue à la dépose : flux séparés dès la source.',
          ],
        },
        {
          id: 'curage-m3-l2',
          titre: 'La démolition mécanique',
          dureeMin: 12,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'La démolition mécanique mobilise des engins équipés d’outils spécialisés : pince de démolition pour sectionner béton et acier, brise-roche hydraulique pour les massifs, grappin de tri pour manutentionner et séparer, cisaille universelle pour les structures métalliques. Le choix de l’engin — portée, puissance, outil — dépend de la hauteur de l’ouvrage, de la nature des structures et des contraintes d’environnement.',
            },
            {
              kind: 'paragraphe',
              texte:
                'Deux configurations dominent : la démolition par le haut (top-down), avec des pelles amenées sur les planchers et travaillant niveau par niveau — méthode lente mais très maîtrisée — et la démolition au sol par pelle à longue portée (long reach), qui travaille depuis l’extérieur sans opérateur dans l’ouvrage. Dans les deux cas : arrosage permanent pour abattre les poussières, périmètre dimensionné aux projections, et surveillance de la stabilité résiduelle à chaque séquence.',
            },
            {
              kind: 'encadre',
              variante: 'a-retenir',
              titre: 'L’opérateur jamais sous la menace',
              texte:
                'Principe directeur de la démolition mécanique : l’engin — et son conducteur — ne se placent jamais sous un élément susceptible de tomber. Portée adaptée, recul suffisant, séquence validée par l’étude de stabilité.',
            },
          ],
          pointsCles: [
            'Outils spécialisés : pince, brise-roche, grappin de tri, cisaille.',
            'Top-down (sur planchers) ou long reach (depuis le sol) selon l’ouvrage.',
            'Arrosage permanent contre les poussières, périmètre aux projections.',
            'Jamais d’engin sous un élément susceptible de tomber.',
          ],
        },
        {
          id: 'curage-m3-l3',
          titre: 'Démolition manuelle et cas particuliers',
          dureeMin: 11,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'La démolition manuelle reste indispensable là où les engins ne passent pas : intérieurs exigus, parties mitoyennes sensibles, ouvrages à préserver, finitions de désolidarisation. Elle exige une discipline renforcée : l’opérateur travaille toujours sur un support stable, jamais sous un élément qu’il fragilise, avec des échafaudages ou nacelles conformes plutôt que des acrotères et linteaux comme postes de travail improvisés.',
            },
            {
              kind: 'paragraphe',
              texte:
                'Certains cas particuliers mobilisent des techniques dédiées : la découpe au fil diamanté pour sectionner le béton sans vibrations (proximité d’ouvrages sensibles), l’éclatement chimique ou mécanique pour les massifs en milieu contraint, le grutage de pré-découpes pour descendre des blocs entiers en sécurité. La démolition explosive (foudroyage), spectaculaire, reste réservée à de très grands ouvrages avec des études et des autorisations spécifiques.',
            },
            {
              kind: 'encadre',
              variante: 'a-retenir',
              titre: 'Support stable ou rien',
              texte:
                'En démolition manuelle, la première question n’est pas « comment casser » mais « d’où travailler » : plancher vérifié, échafaudage conforme ou nacelle. Un acrotère n’est pas un poste de travail.',
            },
          ],
          pointsCles: [
            'Démolition manuelle : intérieurs, mitoyenneté, ouvrages à préserver.',
            'Poste de travail stable obligatoire : plancher vérifié, échafaudage, nacelle.',
            'Fil diamanté : découpe sans vibrations en milieu sensible.',
            'Foudroyage : technique exceptionnelle, études et autorisations spécifiques.',
          ],
        },
      ],
    },
    {
      id: 'curage-m4',
      titre: 'Déchets de chantier',
      lecons: [
        {
          id: 'curage-m4-l1',
          titre: 'Le tri sélectif en flux',
          dureeMin: 12,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'Le tri des déchets de démolition s’organise en flux séparés dès la source : inertes (béton, briques, tuiles, céramiques), bois, métaux, plâtre, et fractions spécifiques (plastiques, cartons, verre). S’y ajoutent les déchets dangereux — amiante, plomb, sols pollués, huiles, aérosols — qui suivent leurs filières réglementaires à part. Le « tout-venant » est l’ennemi : une benne mélangée détruit la valeur de chaque flux.',
            },
            {
              kind: 'paragraphe',
              texte:
                'L’organisation du tri est spatiale autant que documentaire : zone de tri aménagée et signalée, bennes ou alvéoles dédiées par flux, pictogrammes, consignes au personnel dès l’accueil chantier. Les chiffres plaident pour le tri : un gravat de béton propre part au concassage pour devenir granulat recyclé ; le même gravat mélangé part en stockage au prix fort. Tri à la source = valorisation maximale + coûts d’élimination minimaux.',
            },
            {
              kind: 'encadre',
              variante: 'a-retenir',
              titre: 'Le tout-venant, ennemi n° 1',
              texte:
                'Une benne mélangée condamne tous les flux qu’elle contient : plus de recyclage possible, direction le stockage au tarif maximal. Chaque flux séparé à la source est un coût évité et une ressource créée.',
            },
          ],
          pointsCles: [
            'Flux séparés : inertes, bois, métaux, plâtre + filières déchets dangereux.',
            'Zone de tri aménagée, bennes dédiées, pictogrammes, consignes dès l’accueil.',
            'Béton propre → granulat recyclé ; mélangé → stockage au prix fort.',
            'Tri à la source : valorisation maximale, coûts minimaux.',
          ],
        },
        {
          id: 'curage-m4-l2',
          titre: 'Traçabilité et filières d’élimination',
          dureeMin: 12,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'Chaque déchet qui quitte le chantier est tracé. Les déchets non dangereux partent avec un bordereau de suivi simplifié ou un registre tenu à jour ; les déchets dangereux exigent le bordereau de suivi des déchets (BSD), et les déchets d’amiante leur BSDA dédié. Ces documents suivent le déchet jusqu’à l’installation de destination : valorisation matière, incinération ou stockage.',
            },
            {
              kind: 'paragraphe',
              texte:
                'La responsabilité du producteur est le principe clé : l’entreprise de démolition reste responsable de ses déchets jusqu’à leur élimination ou valorisation finale. Elle choisit des transporteurs et des installations autorisés, conserve les bordereaux et registres cinq ans, et peut être tenue de réparer les conséquences d’une filière irrégulière — y compris le dépôt sauvage réalisé par un sous-traitant indélicat. La traçabilité n’est pas de la paperasse : c’est la preuve de la conformité.',
            },
            {
              kind: 'encadre',
              variante: 'reglementation',
              titre: 'Responsabilité du producteur',
              texte:
                'Code de l’environnement, art. L. 541-2 : le producteur de déchets est responsable de leur gestion jusqu’à élimination finale. Articles R. 541-43 et suivants : bordereaux de suivi obligatoires, registres conservés cinq ans.',
            },
          ],
          pointsCles: [
            'BSD pour les déchets dangereux, BSDA pour l’amiante, registre pour le reste.',
            'Le producteur reste responsable jusqu’à l’élimination finale.',
            'Transporteurs et installations autorisés uniquement.',
            'Bordereaux et registres conservés cinq ans : la preuve de conformité.',
          ],
        },
      ],
    },
    {
      id: 'curage-m5',
      titre: 'Études de cas chantier',
      lecons: [
        {
          id: 'curage-m5-l1',
          titre: 'Cas pratique : curage d’un plateau de bureaux',
          dureeMin: 13,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'Contexte : curage complet de deux niveaux de bureaux des années 1980 avant rénovation lourde, immeuble partiellement occupé aux étages inférieurs. Diagnostics : repérage amiante négatif sur les zones concernées après vérification des faux plafonds, diagnostic PEMD identifiant 40 tonnes de mobilier, cloisons et équipements techniques dont 60 % réemployables ou recyclables.',
            },
            {
              kind: 'sous-titre',
              texte: 'L’organisation retenue',
            },
            {
              kind: 'liste',
              items: [
                'Phasage par demi-plateau avec zones de tri à chaque niveau.',
                'Dépose sélective : mobilier vers réemploi, câbles et métaux vers filière dédiée, plâtre isolé.',
                'Évacuation par goulottes fermées vers les bennes, hors horaires de présence des occupants.',
                'Consignation des réseaux électriques et fluides par niveau avant dépose.',
                'Registre déchets tenu quotidiennement, BSD pour les quelques déchets dangereux (tubes fluo, aérosols).',
              ],
            },
            {
              kind: 'paragraphe',
              texte:
                'Résultat : 68 % des déchets valorisés (réemploi + recyclage), zéro plainte des occupants, coûts d’élimination réduits d’un tiers par rapport au scénario tout-venant. Leçon du cas : le PEMD en amont a permis de vendre le réemploi comme une ressource et de dimensionner les bennes au plus juste.',
            },
          ],
          pointsCles: [
            'Diagnostics (amiante + PEMD) avant tout curage, même en rénovation.',
            'Zone de tri par niveau et dépose sélective : la qualité du tri se joue à la dépose.',
            'Goulottes fermées et horaires décalés en immeuble occupé.',
            'PEMD : il transforme le gisement matière en chiffres et en revenus.',
          ],
        },
        {
          id: 'curage-m5-l2',
          titre: 'Cas pratique : démolition d’un bâtiment R+2 en milieu urbain',
          dureeMin: 13,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'Contexte : démolition complète d’un immeuble R+2 en béton, accolé à deux mitoyennetés occupées, rue étroite, école à 50 mètres. Études : repérage amiante avec purge préalable (flocage en sous-face de dalle), étude de stabilité imposant le top-down avec étaiement des mitoyennetés, plan de démolition validé avec arrêt d’étape après purge.',
            },
            {
              kind: 'sous-titre',
              texte: 'Les points critiques gérés',
            },
            {
              kind: 'liste',
              items: [
                'Purge amiante en SS4 certifiée, mesurage de restitution avant démolition.',
                'Top-down : pelleteuses sur planchers, niveau par niveau, jamais sous les mitoyennetés.',
                'Arrosage permanent + bâchage des façades mitoyennes contre poussières et projections.',
                'Évacuation des gravats en dehors des horaires d’entrée et de sortie de l’école.',
                'Tri des inertes à la source : concassage et valorisation en remblai sur site.',
              ],
            },
            {
              kind: 'paragraphe',
              texte:
                'Résultat : opération menée sans incident, 85 % des déchets valorisés dont l’intégralité du béton concassé réutilisé en remblaiement de la plateforme. Leçon du cas : les contraintes urbaines (mitoyenneté, école, rue étroite) se traitent dans le plan de démolition — phasage, horaires, protections — jamais par l’improvisation de chantier.',
            },
          ],
          pointsCles: [
            'Purge amiante validée par mesurage de restitution avant démolition.',
            'Top-down imposé par l’étude de stabilité, mitoyennetés étaillées.',
            'Contraintes urbaines : horaires d’évacuation adaptés à l’école voisine.',
            '85 % de valorisation : le tri à la source paie en démolition lourde.',
          ],
        },
      ],
    },
    {
      id: 'curage-m6',
      titre: 'Économie circulaire et valorisation',
      lecons: [
        {
          id: 'curage-m6-l1',
          titre: 'Le réemploi des matériaux et la REP bâtiment',
          dureeMin: 14,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'Le réemploi est le sommet de la hiérarchie des modes de traitement : remettre un matériau ou un équipement dans le circuit en l’état — portes, menuiseries, radiateurs, poutres, dalles — sans transformation. Il suppose un changement de culture : on ne « jette » plus, on déconstruit un inventaire. Le diagnostic PEMD identifie le gisement ; les plateformes de réemploi et les filières de seconde main en assurent l’écoulement ; le curage sélectif en garantit la qualité.',
            },
            {
              kind: 'paragraphe',
              texte:
                'La REP bâtiment (Responsabilité Élargie du Producteur, filière PMCB — Produits et Matériaux de Construction du Bâtiment) organise la collecte et la valorisation des déchets de chantier : les fabricants financent la filière, des points de collecte se déploient, et les entreprises disposent de solutions de reprise pour leurs déchets triés. Pour le démolisseur, la REP change l’équation économique : trier devient moins cher que mélanger, et les tonnages valorisés s’intègrent aux indicateurs RSE du chantier.',
            },
            {
              kind: 'encadre',
              variante: 'reglementation',
              titre: 'Cadre de la filière',
              texte:
                'Code de l’environnement, art. L. 541-10-8 : filière REP pour les produits et matériaux de construction du bâtiment (PMCB). Loi AGEC : objectifs de valorisation matière et développement du réemploi dans la construction.',
            },
          ],
          pointsCles: [
            'Réemploi : remise dans le circuit en l’état — sommet de la hiérarchie de traitement.',
            'PEMD + plateformes de réemploi + curage sélectif : la chaîne de valeur complète.',
            'REP bâtiment (PMCB) : les fabricants financent collecte et valorisation.',
            'Trier devient moins cher que mélanger : la nouvelle équation économique.',
          ],
        },
        {
          id: 'curage-m6-l2',
          titre: 'Valorisation matière : concassage et recyclage',
          dureeMin: 14,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'Quand le réemploi est impossible, la valorisation matière prend le relais. Le concassage des déchets inertes (béton, briques, tuiles) produit des granulats recyclés utilisables en remblai, sous-couche routière, voire en béton recyclé selon les qualités obtenues. Le concassage mobile sur site supprime les rotations de camions et transforme un coût d’évacuation en ressource immédiatement réutilisable.',
            },
            {
              kind: 'paragraphe',
              texte:
                'Chaque flux a sa filière : les métaux partent à la refonte (taux de recyclage proche de 100 %), le bois non traité vers les panneaux ou l’énergie, le plâtre vers la production de nouvelles plaques (filière dédiée, sans mélange), le plastique vers les filières spécialisées. La qualité de la valorisation dépend intégralement de la propreté du tri en amont : un flux contaminé par des déchets dangereux ou du tout-venant perd sa filière et sa valeur. L’économie circulaire se gagne à la benne, pas à l’usine.',
            },
            {
              kind: 'encadre',
              variante: 'a-retenir',
              titre: 'La hiérarchie des traitements',
              texte:
                'Réemploi > recyclage matière > valorisation énergétique > stockage. Chaque décision de chantier (curage sélectif, tri, concassage) fait monter les déchets dans cette hiérarchie — et chaque benne mélangée les fait redescendre.',
            },
          ],
          pointsCles: [
            'Concassage des inertes : granulats recyclés pour remblai et sous-couches.',
            'Concassage mobile sur site : fin des rotations d’évacuation.',
            'Métaux, bois, plâtre, plastiques : une filière par flux, conditionnée au tri propre.',
            'Hiérarchie : réemploi > recyclage > énergie > stockage.',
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
      id: 'curage-f01',
      categorie: 'DIAGNOSTICS',
      question: 'Quel diagnostic inventorie les matériaux et le gisement de réemploi d’un bâtiment avant démolition ?',
      options: [
        'Le diagnostic termites',
        'Le diagnostic PEMD (Produits, Équipements, Matériaux, Déchets)',
        'Le diagnostic de performance énergétique',
        'Le diagnostic électrique',
      ],
      reponse: 1,
      explication:
        'Le diagnostic PEMD, obligatoire avant démolition significative, inventorie matériaux et équipements, quantifie les gisements et identifie le potentiel de réemploi et de recyclage.',
    },
    {
      id: 'curage-f02',
      categorie: 'PRÉPARATION',
      question: 'Quelle phase précède toujours la démolition structurelle ?',
      options: [
        'La peinture des façades',
        'La purge des polluants (amiante, plomb) et le curage',
        'Le coulage des fondations',
        'La pose des menuiseries',
      ],
      reponse: 1,
      explication:
        'On dépollue avant de démolir : purge amiante validée par mesurage de restitution, puis curage du non-structurel, puis seulement démolition structurelle.',
    },
    {
      id: 'curage-f03',
      categorie: 'STABILITÉ',
      question: 'Quel document définit l’ordre de retrait des éléments porteurs ?',
      options: [
        'Le carnet de bord',
        'L’étude de stabilité',
        'Le plan de masse',
        'Le devis détaillé',
      ],
      reponse: 1,
      explication:
        'L’étude de stabilité, menée par un bureau d’études, analyse le comportement de la structure à chaque phase et fixe l’ordre des retraits et les étaiements nécessaires.',
    },
    {
      id: 'curage-f04',
      categorie: 'STABILITÉ',
      question: 'Dans quel ordre démolit-on une structure ?',
      options: [
        'Du bas vers le haut',
        'Dans l’ordre inverse de la construction, de haut en bas',
        'Au hasard selon l’avancement',
        'Par les fondations d’abord',
      ],
      reponse: 1,
      explication:
        'On démolit dans l’ordre inverse de la construction : du haut vers le bas, du non-porteur vers le porteur, avec reprise de charges avant tout retrait d’élément structurel.',
    },
    {
      id: 'curage-f05',
      categorie: 'SÉCURITÉ',
      question: 'Quelle est la règle absolue concernant les piétons et les engins de démolition ?',
      options: [
        'Les piétons peuvent passer rapidement',
        'Aucun piéton dans le rayon d’action d’un engin en travail',
        'Les piétons ont la priorité',
        'Un gilet suffit pour approcher',
      ],
      reponse: 1,
      explication:
        'Les collisions engin-piéton dominent les accidents graves en démolition : le rayon d’action d’un engin en travail est interdit à tout piéton, sans exception.',
    },
    {
      id: 'curage-f06',
      categorie: 'SÉCURITÉ',
      question: 'Quelles démarches protègent contre l’endommagement des réseaux enterrés ?',
      options: [
        'Aucune, on creuse prudemment',
        'La DT, la DICT et le marquage-piquetage',
        'Un simple appel à la mairie',
        'Une photo Google Maps',
      ],
      reponse: 1,
      explication:
        'Déclaration de projet de travaux (DT), déclaration d’intention de commencement de travaux (DICT) et marquage-piquetage au sol : le triptyque anti-endommagement obligatoire.',
    },
    {
      id: 'curage-f07',
      categorie: 'SÉCURITÉ',
      question: 'Peut-on stocker des gravats sur un plancher en cours de démolition ?',
      options: [
        'Oui, sans limite',
        'Non, sauf vérification de la capacité portante',
        'Oui, si les gravats sont secs',
        'Oui, la nuit uniquement',
      ],
      reponse: 1,
      explication:
        'Un plancher fragilisé peut s’effondrer sous une accumulation de gravats : pas de stockage sans vérification de la capacité portante par l’étude de stabilité.',
    },
    {
      id: 'curage-f08',
      categorie: 'TECHNIQUES',
      question: 'Qu’est-ce que le curage ?',
      options: [
        'Le nettoyage des égouts',
        'La dépose méthodique de tous les éléments non structurels',
        'Le terrassement des fondations',
        'Le décapage des façades',
      ],
      reponse: 1,
      explication:
        'Le curage dépose le non-structurel (menuiseries, cloisons, réseaux, équipements) dans l’ordre inverse du montage, en préparant le tri sélectif et la démolition structurelle.',
    },
    {
      id: 'curage-f09',
      categorie: 'TECHNIQUES',
      question: 'Quel outil d’engin sectionne le béton et l’acier en démolition mécanique ?',
      options: ['Le godet rétro', 'La pince de démolition', 'La lame de niveleuse', 'Le rouleau compresseur'],
      reponse: 1,
      explication:
        'La pince de démolition sectionne béton et acier ; le brise-roche attaque les massifs, le grappin de tri manutentionne, la cisaille coupe les structures métalliques.',
    },
    {
      id: 'curage-f10',
      categorie: 'TECHNIQUES',
      question: 'Pourquoi arrose-t-on en permanence pendant une démolition mécanique ?',
      options: [
        'Pour refroidir les engins',
        'Pour abattre les poussières à la source',
        'Pour laver les gravats',
        'Pour arroser les plantations',
      ],
      reponse: 1,
      explication:
        'L’arrosage plaque les poussières au sol à la source : protection des opérateurs, des riverains et des autres corps d’état contre les poussières minérales.',
    },
    {
      id: 'curage-f11',
      categorie: 'TECHNIQUES',
      question: 'Qu’est-ce que la démolition « top-down » ?',
      options: [
        'Démolir depuis le sol avec une pelle longue portée',
        'Démolir niveau par niveau avec des engins posés sur les planchers',
        'Démolir par explosif',
        'Démolir les toitures en dernier',
      ],
      reponse: 1,
      explication:
        'En top-down, des pelleteuses sont amenées sur les planchers et démolissent niveau par niveau : méthode lente mais très maîtrisée, imposée par certaines études de stabilité.',
    },
    {
      id: 'curage-f12',
      categorie: 'DÉCHETS',
      question: 'Quels flux constituent le tri sélectif de base d’une démolition ?',
      options: [
        'Une seule benne tout-venant',
        'Inertes, bois, métaux, plâtre + filières déchets dangereux à part',
        'Uniquement les métaux',
        'Deux bennes au choix du chef',
      ],
      reponse: 1,
      explication:
        'Tri en flux séparés à la source : inertes, bois, métaux, plâtre, fractions spécifiques — et filières réglementaires dédiées pour les déchets dangereux.',
    },
    {
      id: 'curage-f13',
      categorie: 'DÉCHETS',
      question: 'Pourquoi le « tout-venant » est-il à proscrire ?',
      options: [
        'Il est plus lourd',
        'Il détruit la valeur de tous les flux et part au stockage au tarif maximal',
        'Il prend plus de place',
        'Il est interdit de le photographier',
      ],
      reponse: 1,
      explication:
        'Une benne mélangée rend tout recyclage impossible : direction le stockage au coût maximal. Chaque flux séparé à la source est un coût évité et une ressource créée.',
    },
    {
      id: 'curage-f14',
      categorie: 'DÉCHETS',
      question: 'Qui est responsable des déchets d’une démolition jusqu’à leur élimination finale ?',
      options: [
        'Le transporteur uniquement',
        'Le producteur des déchets (l’entreprise)',
        'La mairie',
        'Personne une fois la benne partie',
      ],
      reponse: 1,
      explication:
        'Code de l’environnement, art. L. 541-2 : le producteur reste responsable de ses déchets jusqu’à élimination ou valorisation finale — y compris en cas de dépôt sauvage par un sous-traitant.',
    },
    {
      id: 'curage-f15',
      categorie: 'DÉCHETS',
      question: 'Quel document trace les déchets dangereux d’un chantier de démolition ?',
      options: [
        'Le bordereau de suivi des déchets (BSD)',
        'Le bon de café',
        'Le planning de paie',
        'Le registre du bâtiment',
      ],
      reponse: 0,
      explication:
        'Le BSD suit chaque déchet dangereux jusqu’à l’installation de traitement ; le BSDA est la version dédiée à l’amiante. Conservation : cinq ans.',
    },
    {
      id: 'curage-f16',
      categorie: 'SÉCURITÉ',
      question: 'Comment protège-t-on les chutes de hauteur en démolition manuelle ?',
      options: [
        'Par des garde-corps maintenus au maximum, trémies protégées, harnais en dernier recours',
        'Par des cris d’alerte',
        'Par des matelas au sol',
        'En travaillant vite',
      ],
      reponse: 0,
      explication:
        'Protection collective d’abord : garde-corps maintenus jusqu’au dernier moment, trémies et bords de dalles protégés. Le harnais ne vient que lorsque la protection collective est impossible.',
    },
    {
      id: 'curage-f17',
      categorie: 'PRÉPARATION',
      question: 'Que signifie « consigner les réseaux » avant démolition ?',
      options: [
        'Les photographier',
        'Les mettre hors service (électricité, gaz, eau) et en verrouiller l’accès',
        'Les repeindre',
        'Les déplacer d’un mètre',
      ],
      reponse: 1,
      explication:
        'La consignation met les réseaux hors tension / hors pression et verrouille leur remise en service : condition préalable à toute démolition ou curage.',
    },
    {
      id: 'curage-f18',
      categorie: 'TECHNIQUES',
      question: 'Quelle technique découpe le béton sans vibrations près d’ouvrages sensibles ?',
      options: ['Le marteau-piqueur', 'Le fil diamanté', 'Le brise-roche', 'Le foudroyage'],
      reponse: 1,
      explication:
        'La découpe au fil diamanté sectionne le béton proprement, sans vibrations ni à-coups : la technique de référence en milieu sensible (mitoyenneté, ouvrages à préserver).',
    },
    {
      id: 'curage-f19',
      categorie: 'ORGANISATION',
      question: 'Qu’est-ce qu’un arrêt d’étape dans un plan de démolition ?',
      options: [
        'Une pause café obligatoire',
        'Un point de contrôle formalisé entre phases, validé par écrit avant de continuer',
        'Un arrêt de chantier définitif',
        'Une visite de la mairie',
      ],
      reponse: 1,
      explication:
        'Entre phases critiques (fin de purge, avant démolition structurelle), un arrêt d’étape : on vérifie, on documente, on valide par écrit — puis on continue.',
    },
    {
      id: 'curage-f20',
      categorie: 'DÉCHETS',
      question: 'Que devient un gravat de béton propre et trié ?',
      options: [
        'Il part forcément en décharge',
        'Il est concassé en granulat recyclé pour remblai ou sous-couche',
        'Il est interdit de le réutiliser',
        'Il fond au soleil',
      ],
      reponse: 1,
      explication:
        'Le béton trié et concassé produit des granulats recyclés (remblai, sous-couche, parfois béton recyclé). Le même gravat mélangé part au stockage au prix fort.',
    },
  ],
  qcmIntermediaires: [
    {
      id: 'curage-i01',
      categorie: 'DIAGNOSTICS',
      question: 'Quelles informations clés apporte le diagnostic PEMD au chef de chantier ?',
      options: [
        'La couleur des murs',
        'La nature, la quantité et le potentiel de valorisation de chaque matériau',
        'Le nom des anciens occupants',
        'La date de construction exacte',
      ],
      reponse: 1,
      explication:
        'Le PEMD quantifie les gisements par matériau et leur potentiel (réemploi, recyclage, élimination) : il dimensionne les bennes, les filières et le chiffrage du tri.',
    },
    {
      id: 'curage-i02',
      categorie: 'SÉCURITÉ',
      question: 'Qui arbitre les séquences entre engins et opérateurs au sol en coactivité ?',
      options: ['Le premier arrivé', 'Le coordinateur de chantier', 'Le conducteur de travaux du voisin', 'Personne'],
      reponse: 1,
      explication:
        'Le coordinateur de chantier arbitre les séquences et fait respecter le plan de circulation : séparation des flux piétons/engins et créneaux dédiés.',
    },
    {
      id: 'curage-i03',
      categorie: 'TECHNIQUES',
      question: 'Quel engin privilégier pour démolir depuis l’extérieur sans opérateur dans l’ouvrage ?',
      options: [
        'Une mini-pelle 1 tonne',
        'Une pelle à longue portée (long reach)',
        'Un chariot télescopique',
        'Un bulldozer',
      ],
      reponse: 1,
      explication:
        'La pelle longue portée travaille depuis le sol, à distance de l’ouvrage : l’opérateur ne pénètre jamais dans la structure en cours de démolition.',
    },
    {
      id: 'curage-i04',
      categorie: 'DÉCHETS',
      question: 'Combien de temps conserve-t-on bordereaux de suivi et registres de déchets ?',
      options: ['1 mois', '1 an', '5 ans', '50 ans'],
      reponse: 2,
      explication:
        'Bordereaux de suivi (BSD) et registres de déchets se conservent cinq ans : ils constituent la preuve de conformité de la filière en cas de contrôle.',
    },
    {
      id: 'curage-i05',
      categorie: 'ÉCONOMIE CIRCULAIRE',
      question: 'Qu’est-ce que la REP bâtiment (filière PMCB) ?',
      options: [
        'Une taxe sur les engins',
        'La responsabilité élargie des fabricants, qui financent collecte et valorisation des déchets de construction',
        'Une assurance chantier obligatoire',
        'Un label architectural',
      ],
      reponse: 1,
      explication:
        'La REP PMCB fait financer par les fabricants la collecte et la valorisation des déchets du bâtiment : points de reprise, filières organisées, tri rendu économiquement intéressant.',
    },
    {
      id: 'curage-i06',
      categorie: 'ÉCONOMIE CIRCULAIRE',
      question: 'Quelle est la hiérarchie correcte des modes de traitement des déchets ?',
      options: [
        'Stockage > recyclage > réemploi',
        'Réemploi > recyclage matière > valorisation énergétique > stockage',
        'Incinération > réemploi > tri',
        'Tous se valent',
      ],
      reponse: 1,
      explication:
        'Réemploi en l’état d’abord, puis recyclage matière, puis valorisation énergétique, stockage en tout dernier : chaque décision de chantier fait monter ou descendre les déchets dans cette hiérarchie.',
    },
  ],
  qcmExpertes: [
    {
      id: 'curage-e01',
      categorie: 'STABILITÉ',
      question: 'En top-down, quel contrôle conditionne la poursuite après chaque niveau démoli ?',
      options: [
        'La météo du lendemain',
        'La vérification de la stabilité résiduelle et de la capacité des planchers supportant les engins',
        'Le nombre de camions disponibles',
        'La couleur des gravats',
      ],
      reponse: 1,
      explication:
        'Chaque séquence top-down modifie la structure : stabilité résiduelle et capacité portante des planchers (charges des engins + gravats) sont vérifiées avant de poursuivre.',
    },
    {
      id: 'curage-e02',
      categorie: 'PRÉPARATION',
      question: 'Quel enchaînement est conforme pour une démolition avec amiante ?',
      options: [
        'Démolition puis repérage',
        'Repérage, purge SS4, mesurage de restitution, puis démolition',
        'Curage, démolition, puis purge',
        'Purge et démolition simultanées pour gagner du temps',
      ],
      reponse: 1,
      explication:
        'La purge amiante (entreprise SS4 certifiée) se termine par un mesurage de restitution conforme : c’est la condition de démarrage de la démolition, jamais une activité simultanée.',
    },
    {
      id: 'curage-e03',
      categorie: 'ÉCONOMIE CIRCULAIRE',
      question: 'Quel trio rend un programme de réemploi réellement efficace ?',
      options: [
        'Affiche, slogans, bonne volonté',
        'PEMD quantifié, plateformes/filières d’écoulement, curage sélectif soigneux',
        'Bennes supplémentaires, camions rapides, stockage long',
        'Prix bas, délais courts, méthode classique',
      ],
      reponse: 1,
      explication:
        'Le réemploi exige une chaîne complète : le PEMD identifie le gisement, les plateformes et filières assurent l’écoulement, le curage sélectif garantit la qualité des matériaux déposés.',
    },
    {
      id: 'curage-e04',
      categorie: 'SÉCURITÉ',
      question: 'Comment dimensionne-t-on le périmètre de sécurité d’une démolition ?',
      options: [
        'Au hasard, une longueur de ruban',
        'Selon la hauteur de l’ouvrage, les techniques (projections) et le rayon des engins',
        'Selon la couleur des clôtures disponibles',
        'Selon le nombre de riverains',
      ],
      reponse: 1,
      explication:
        'Le périmètre se calcule : chute d’objets et projections liées à la hauteur et aux techniques, rayon d’action des engins, zones d’évacuation des gravats. Clôtures rigides et accès contrôlés.',
    },
    {
      id: 'curage-e05',
      categorie: 'DÉCHETS',
      question: 'Un sous-traitant de transport dépose les gravats en dépôt sauvage. Qui est exposé ?',
      options: [
        'Personne, la benne est partie',
        'Le producteur des déchets, responsable jusqu’à l’élimination finale',
        'Uniquement le chauffeur',
        'Le propriétaire du terrain du dépôt',
      ],
      reponse: 1,
      explication:
        'La responsabilité du producteur (art. L. 541-2) suit le déchet jusqu’à l’élimination finale : filière irrégulière ou dépôt sauvage engagent l’entreprise productrice.',
    },
    {
      id: 'curage-e06',
      categorie: 'TECHNIQUES',
      question: 'Dans quel cas le foudroyage (démolition explosive) est-il envisageable ?',
      options: [
        'Pour tout bâtiment de plus de deux étages',
        'Pour de très grands ouvrages, avec études et autorisations spécifiques',
        'Quand le client est pressé',
        'Jamais, il est interdit en France',
      ],
      reponse: 1,
      explication:
        'Le foudroyage reste exceptionnel : très grands ouvrages, études de stabilité et de sécurité poussées, autorisations spécifiques, périmètres d’exclusion très larges.',
    },
  ],
}
