import type { ThemeContent } from './types'

/* ------------------------------------------------------------------ */
/* Risques Plomb — modules 1-4 (Essentiel), +5 (Complet), +6 (Premium) */
/* ------------------------------------------------------------------ */

export const PLOMB: ThemeContent = {
  themeId: 'plomb',
  modules: [
    {
      id: 'plomb-m1',
      titre: 'Le risque plomb : comprendre',
      lecons: [
        {
          id: 'plomb-m1-l1',
          titre: 'Le plomb et le saturnisme : effets sur la santé',
          dureeMin: 12,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'Le plomb est un métal lourd massivement utilisé dans le bâtiment jusqu’au milieu du XXe siècle : peintures (minium, céruse), tuyauteries, soudures, plaques de couverture. Interdit dans les peintures depuis 1948, il reste présent dans des millions de logements et de bâtiments anciens. Lors de travaux de rénovation — grattage, ponçage, découpe, démolition — les peintures plombées se transforment en poussières et fumées invisibles qui pénètrent l’organisme.',
            },
            {
              kind: 'paragraphe',
              texte:
                'L’intoxication par le plomb porte un nom : le saturnisme. C’est une maladie professionnelle reconnue (tableau n° 1 du régime général) qui se manifeste par des troubles digestifs (coliques de plomb), neurologiques (maux de tête, troubles de la concentration, encéphalopathie dans les cas graves), une anémie et des atteintes rénales. Le plomb se stocke dans les os pendant des décennies : les effets sont cumulatifs, même à faible dose. Les femmes enceintes sont particulièrement exposées, le plomb traversant la barrière placentaire.',
            },
            {
              kind: 'encadre',
              variante: 'a-retenir',
              titre: 'Un poison cumulatif',
              texte:
                'Le plomb ne s’élimine quasiment pas : chaque exposition s’ajoute aux précédentes. Un chantier « court » répété toute l’année peut suffire à dépasser les seuils biologiques. La prévention quotidienne est la seule protection réelle.',
            },
          ],
          pointsCles: [
            'Le plomb est présent dans les peintures des bâtiments d’avant 1949.',
            'Le saturnisme est une maladie professionnelle reconnue (tableau n° 1).',
            'Les effets sont cumulatifs : le plomb se stocke durablement dans les os.',
            'Femmes enceintes et jeunes travailleurs sont des publics à protéger en priorité.',
          ],
        },
        {
          id: 'plomb-m1-l2',
          titre: 'Où se cache le plomb dans le bâtiment ?',
          dureeMin: 10,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'Dans les bâtiments construits avant 1949, le plomb se concentre principalement dans les peintures anciennes, souvent recouvertes de couches plus récentes qui le masquent. Les boiseries (portes, fenêtres, plinthes, escaliers), les ferronneries (garde-corps, radiateurs, tuyaux de descente) et les façades sont les supports les plus fréquents. Plus la peinture est ancienne et écaillée, plus le risque de mise en suspension de poussières plombifères est élevé.',
            },
            {
              kind: 'sous-titre',
              texte: 'Les autres sources à ne pas oublier',
            },
            {
              kind: 'liste',
              items: [
                'Canalisations et brasures de plomb sur les réseaux d’eau anciens.',
                'Soudures et calfeutrements de plomb en couverture et zinguerie.',
                'Plaques et feuilles de plomb (toitures, écrans acoustiques, protection radiologique).',
                'Certains sols et mastics anciens contenant des pigments plombifères.',
              ],
            },
            {
              kind: 'paragraphe',
              texte:
                'En l’absence d’information fiable sur l’âge des peintures, la règle de prudence s’impose : tout bâtiment antérieur à 1949 est présumé contenir du plomb. Seul un repérage documenté permet de lever cette présomption et d’adapter les mesures de prévention au niveau de risque réel du chantier.',
            },
          ],
          pointsCles: [
            'Peintures anciennes sur boiseries, ferronneries et façades : source n° 1.',
            'Tuyauteries, soudures et plaques de plomb complètent le paysage du risque.',
            'Présomption de présence pour tout bâtiment d’avant 1949.',
            'Le repérage documenté est le seul moyen de lever la présomption.',
          ],
        },
        {
          id: 'plomb-m1-l3',
          titre: 'Voies d’exposition et situations à risque',
          dureeMin: 11,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'Sur un chantier, l’exposition au plomb se fait à 90 % par inhalation : poussières de ponçage et de grattage, fumées de découpe au chalumeau, aérosols de décapage. Ces particules, souvent invisibles, franchissent les barrières respiratoires et passent dans le sang. La voie digestive complète le tableau : mains souillées portées à la bouche, repas pris sur zone, cigarette contaminée.',
            },
            {
              kind: 'sous-titre',
              texte: 'Les opérations les plus émettrices',
            },
            {
              kind: 'liste',
              items: [
                'Ponçage mécanique à sec de peintures anciennes.',
                'Découpe thermique (chalumeau, disqueuse) de pièces peintes ou de tuyaux de plomb.',
                'Grattage manuel intensif et décapage chimique.',
                'Démolition de menuiseries et évacuation de gravats souillés.',
              ],
            },
            {
              kind: 'encadre',
              variante: 'a-retenir',
              titre: 'Le facteur temps',
              texte:
                'L’exposition dépend de la concentration ET de la durée. Une tâche courte mais très émettrice (découpe au chalumeau) peut exposer autant qu’une journée de grattage manuel. Évaluez chaque opération, pas seulement le chantier globalement.',
            },
          ],
          pointsCles: [
            'Inhalation de poussières et fumées : voie d’exposition principale.',
            'Ingestion par les mains souillées : manger, boire, fumer sur zone est interdit.',
            'Ponçage à sec et découpe thermique sont les opérations les plus émettrices.',
            'Risque = concentration × durée : évaluer chaque opération séparément.',
          ],
        },
      ],
    },
    {
      id: 'plomb-m2',
      titre: 'Cadre réglementaire',
      lecons: [
        {
          id: 'plomb-m2-l1',
          titre: 'VLEP du plomb : ce que change le décret 2026-253',
          dureeMin: 12,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'La valeur limite d’exposition professionnelle (VLEP) au plomb inorganique mesure la concentration maximale admissible dans l’air des lieux de travail, en moyenne sur une journée de 8 heures. Longtemps fixée à 0,15 mg/m³ puis abaissée à 0,10 mg/m³, elle est ramenée à 0,05 mg/m³ par le décret n° 2026-253, qui transpose les exigences européennes renforcées en matière d’agents chimiques dangereux.',
            },
            {
              kind: 'paragraphe',
              texte:
                'Ce durcissement a des conséquences directes sur les chantiers : des opérations autrefois considérées comme « peu émettrices » peuvent désormais conduire à un dépassement de la VLEP. L’employeur doit réévaluer ses mesures de prévention, renforcer les protections collectives (captage, arrosage) et généraliser les mesurages d’empoussièrement sur les postes exposés. La VLEP est une obligation de résultat : sa conformité se prouve par des mesures, pas par une intention.',
            },
            {
              kind: 'encadre',
              variante: 'reglementation',
              titre: 'Textes de référence',
              texte:
                'Décret n° 2026-253 modifiant le Code du travail (art. R. 4222-10) : VLEP 8 h du plomb inorganique fixée à 0,05 mg/m³. Voir aussi art. R. 4412-93 et suivants pour les obligations de prévention.',
            },
          ],
          pointsCles: [
            'VLEP 8 h du plomb inorganique : 0,05 mg/m³ depuis le décret 2026-253.',
            'La VLEP est une obligation de résultat, vérifiable par mesurage.',
            'Le durcissement impose de réévaluer les mesures de prévention existantes.',
            'Mesurages d’empoussièrement renforcés sur les postes exposés.',
          ],
        },
        {
          id: 'plomb-m2-l2',
          titre: 'Les obligations de l’employeur',
          dureeMin: 13,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'Dès lors qu’un risque d’exposition au plomb est identifié, l’employeur entre dans le régime renforcé des agents chimiques dangereux. Première obligation : l’évaluation du risque, documentée et actualisée, qui identifie les postes exposés, les opérations émettrices et le niveau d’exposition prévisible. Elle alimente le document unique d’évaluation des risques (DUERP) et, en coactivité, le plan de prévention.',
            },
            {
              kind: 'sous-titre',
              texte: 'Les mesures qui en découlent',
            },
            {
              kind: 'liste',
              items: [
                'Substituer ou limiter : privilégier les procédés à faible émission dès la conception du chantier.',
                'Mettre en place les protections collectives avant les protections individuelles.',
                'Organiser l’information et la formation des travailleurs exposés.',
                'Mettre en place un suivi médical renforcé avec surveillance de la plombémie.',
                'Faire réaliser des contrôles périodiques de l’empoussièrement par un organisme accrédité.',
              ],
            },
            {
              kind: 'encadre',
              variante: 'reglementation',
              titre: 'Code du travail',
              texte:
                'Articles R. 4412-93 à R. 4412-98 : évaluation du risque, mesures de prévention et contrôles pour les travaux exposant au plomb. Article R. 4624-23 : suivi individuel renforcé de l’état de santé des travailleurs exposés.',
            },
          ],
          pointsCles: [
            'Évaluation documentée du risque plomb : obligation préalable à tout chantier.',
            'Priorité absolue aux protections collectives sur les EPI.',
            'Formation et information des travailleurs exposés obligatoires.',
            'Suivi médical renforcé avec dosage de la plombémie.',
          ],
        },
      ],
    },
    {
      id: 'plomb-m3',
      titre: 'Repérage et diagnostics',
      lecons: [
        {
          id: 'plomb-m3-l1',
          titre: 'Le repérage plomb avant travaux (CREP)',
          dureeMin: 12,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'Le Constat de Risque d’Exposition au Plomb (CREP) est le document qui identifie la présence de plomb dans les peintures d’un bâtiment. Obligatoire lors de la vente ou de la location d’un logement construit avant le 1er janvier 1949, il devient une pièce essentielle en amont des travaux : il indique à l’entreprise quelles zones sont plombées et quel niveau de précaution appliquer.',
            },
            {
              kind: 'paragraphe',
              texte:
                'Le repérage est réalisé par un opérateur certifié, au moyen d’analyses par fluorescence X qui détectent le plomb sans destruction. En l’absence de CREP ou lorsque les travaux portent sur des éléments non couverts par le constat (ferronneries extérieures, toitures, réseaux), le maître d’ouvrage doit faire réaliser un repérage complémentaire. Sans document, l’entreprise applique la présomption de présence : elle organise le chantier comme si toutes les peintures étaient plombées.',
            },
            {
              kind: 'encadre',
              variante: 'a-retenir',
              titre: 'Réflexe chantier',
              texte:
                'Avant de démarrer, exigez le CREP ou le repérage complémentaire. S’il n’existe pas, consignez la présomption de présence au dossier chantier et appliquez les mesures de prévention maximales. Un doute non documenté se paie en exposition.',
            },
          ],
          pointsCles: [
            'CREP obligatoire pour les bâtiments construits avant le 1er janvier 1949.',
            'Repérage réalisé par un opérateur certifié (fluorescence X, sans destruction).',
            'Repérage complémentaire pour les ouvrages non couverts par le CREP.',
            'Sans document : présomption de présence et prévention maximale.',
          ],
        },
        {
          id: 'plomb-m3-l2',
          titre: 'Mesurages et évaluation de l’exposition',
          dureeMin: 12,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'L’évaluation de l’exposition repose sur deux familles d’indicateurs complémentaires. L’empoussièrement de l’air, mesuré au poste de travail par un organisme accrédité, quantifie la concentration de plomb inhalé pendant une durée représentative et se compare à la VLEP de 0,05 mg/m³. La plombémie, dosage du plomb dans le sang réalisé dans le cadre du suivi médical, traduit l’imprégnation réelle du travailleur, toutes voies d’exposition confondues.',
            },
            {
              kind: 'paragraphe',
              texte:
                'Un mesurage se prépare : choix des postes les plus exposés, période représentative de l’activité, traçabilité des conditions de prélèvement. Le résultat s’interprète avec son incertitude de mesure : une valeur proche de la VLEP doit conduire aux mêmes actions qu’un dépassement franc. Les résultats sont conservés, communiqués au médecin du travail et versés au dossier de prévention du chantier.',
            },
            {
              kind: 'encadre',
              variante: 'reglementation',
              titre: 'Contrôles périodiques',
              texte:
                'Code du travail, art. R. 4412-27 : contrôle au moins annuel de la VLEP lorsqu’un risque est identifié, par organisme accrédité. Article R. 4412-94 : adaptation aux travaux au plomb avec mesurages sur les opérations représentatives.',
            },
          ],
          pointsCles: [
            'Empoussièrement (air) et plombémie (sang) : deux indicateurs complémentaires.',
            'Mesurage au poste par organisme accrédité, sur durée représentative.',
            'Une valeur proche de la VLEP commande les mêmes actions qu’un dépassement.',
            'Résultats conservés et transmis au médecin du travail.',
          ],
        },
      ],
    },
    {
      id: 'plomb-m4',
      titre: 'Prévention et protection',
      lecons: [
        {
          id: 'plomb-m4-l1',
          titre: 'Protections collectives et organisation du chantier',
          dureeMin: 13,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'La hiérarchie des mesures de prévention place les protections collectives au premier rang : elles agissent à la source et protègent tout le monde, y compris les autres corps d’état présents sur le chantier. Le captage des poussières à la source (outils raccordés à une aspiration à filtration absolue), le travail en voie humide (pulvérisation d’eau avant et pendant le grattage) et la limitation des opérations thermiques constituent le socle technique.',
            },
            {
              kind: 'sous-titre',
              texte: 'Organiser la zone',
            },
            {
              kind: 'liste',
              items: [
                'Baliser et signaler la zone d’intervention ; limiter l’accès aux seuls intervenants.',
                'Phaser les travaux pour réduire la durée d’exposition de chaque opérateur.',
                'Prévoir une zone de restauration et de pause séparée, propre et ventilée.',
                'Nettoyer en fin de poste à l’aspirateur à filtration absolue — jamais de balayage à sec.',
              ],
            },
            {
              kind: 'paragraphe',
              texte:
                'L’organisation compte autant que le matériel : une rotation des postes réduit le temps d’exposition individuel, un phasage intelligent évite la coactivité avec des travailleurs non protégés, et un nettoyage rigoureux empêche la re-suspension des poussières déposées au sol.',
            },
          ],
          pointsCles: [
            'Captage à la source et voie humide : les deux mesures techniques de base.',
            'Balisage, phasage et rotation des postes réduisent l’exposition collective.',
            'Aspirateur à filtration absolue pour le nettoyage ; balayage à sec interdit.',
            'Les protections collectives priment toujours sur les EPI.',
          ],
        },
        {
          id: 'plomb-m4-l2',
          titre: 'Équipements de protection individuelle et hygiène',
          dureeMin: 12,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'Les EPI du travailleur exposé au plomb forment un ensemble cohérent : appareil de protection respiratoire à filtre P3 (demi-masque ou masque complet), combinaison à usage unique de catégorie III, gants, lunettes ou écran facial, chaussures de sécurité dédiées à la zone. Chaque élément se choisit en fonction du niveau d’exposition évalué et se porte pendant toute la durée de l’opération.',
            },
            {
              kind: 'paragraphe',
              texte:
                'L’hygiène est l’autre pilier : interdiction absolue de manger, boire et fumer dans la zone de travail ; lavage des mains et du visage avant toute pause ; douche en fin de poste lorsque les installations le permettent ; tenue de travail retirée selon un protocole qui évite la dispersion (du haut vers le bas, en se roulant vers l’intérieur) et jamais ramenée au domicile. Les vêtements de ville restent dans un vestiaire séparé de la zone souillée.',
            },
            {
              kind: 'encadre',
              variante: 'a-retenir',
              titre: 'Le filtre P3, pourquoi ?',
              texte:
                'Les poussières de plomb sont des particules fines : seuls les filtres de classe P3 (efficacité ≥ 99,95 %) offrent une protection adaptée aux opérations émettrices. Un masque FFP1 ou FFP2 est insuffisant pour le grattage ou le ponçage de peintures plombées.',
            },
          ],
          pointsCles: [
            'Protection respiratoire à filtre P3 obligatoire sur opérations émettrices.',
            'Combinaison à usage unique, retirée selon un protocole anti-dispersion.',
            'Manger, boire, fumer : interdits dans la zone de travail.',
            'Jamais de tenue de travail au domicile ; vestiaires séparés.',
          ],
        },
        {
          id: 'plomb-m4-l3',
          titre: 'Conduite à tenir et suivi médical',
          dureeMin: 11,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'Le suivi individuel renforcé est obligatoire pour tout travailleur exposé au plomb : visites médicales rapprochées et dosage périodique de la plombémie. En cas de plombémie élevée, le médecin du travail peut proposer une restriction d’exposition temporaire ou un changement de poste. Le travailleur est informé de ses résultats et de leur signification.',
            },
            {
              kind: 'paragraphe',
              texte:
                'En cours de chantier, certains signaux doivent déclencher une alerte immédiate : poussière visible en suspension malgré les mesures de captage, rupture d’une protection (aspiration en panne, combinaison déchirée), symptômes évoquant une exposition (maux de tête persistants, douleurs abdominales, fatigue inhabituelle). La conduite à tenir est toujours la même : arrêter l’opération, sortir de la zone, signaler au chef de chantier, et ne reprendre qu’après correction des mesures de prévention.',
            },
            {
              kind: 'encadre',
              variante: 'reglementation',
              titre: 'Suivi renforcé',
              texte:
                'Code du travail, art. R. 4624-23 : suivi individuel renforcé obligatoire pour les travailleurs exposés au plomb. Arrêté fixant les valeurs biologiques d’imprégnation : la plombémie est l’indicateur de référence du suivi médical.',
            },
          ],
          pointsCles: [
            'Suivi médical renforcé et plombémie périodique pour tout travailleur exposé.',
            'Plombémie élevée : restriction d’exposition ou changement de poste possible.',
            'Signal d’alerte = poussière visible, protection défaillante, symptômes.',
            'Conduite à tenir : arrêter, sortir, signaler, reprendre après correction.',
          ],
        },
      ],
    },
    {
      id: 'plomb-m5',
      titre: 'Techniques d’intervention et déchets',
      lecons: [
        {
          id: 'plomb-m5-l1',
          titre: 'Techniques à faible émission sur peintures plombées',
          dureeMin: 14,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'Face à une peinture plombée, le choix de la technique d’intervention détermine directement le niveau d’exposition. La référence est le travail en voie humide : pulvérisation d’eau (éventuellement additivée) avant et pendant le grattage, qui plaque les particules au sol et réduit fortement la mise en suspension. Le grattage manuel humide reste la technique la moins émettrice pour les surfaces accessibles.',
            },
            {
              kind: 'sous-titre',
              texte: 'Hiérarchie des techniques',
            },
            {
              kind: 'liste',
              items: [
                'Grattage manuel en voie humide : référence pour les petites surfaces.',
                'Ponçage mécanique raccordé à une aspiration à filtration absolue (classe H).',
                'Décapage chimique en gel : faible émission mais déchets liquides à traiter.',
                'Découpe thermique : à proscrire sur peintures plombées — fumées de plomb très toxiques.',
              ],
            },
            {
              kind: 'paragraphe',
              texte:
                'Le chalumeau mérite une mention spéciale : au-delà de 500 °C, le plomb se volatilise en fumées oxydées extrêmement fines, qui traversent les filtres ordinaires. Sa simple substitution par un décapeur thermique à air chaud tempéré ou une lame chauffante réduit drastiquement le risque. La règle d’or : plus l’énergie déployée est élevée, plus l’émission est forte — choisir toujours le procédé le plus « doux » compatible avec l’objectif du chantier.',
            },
          ],
          pointsCles: [
            'Voie humide : la technique de référence pour le grattage des peintures plombées.',
            'Ponçage mécanique uniquement avec aspiration à filtration absolue (classe H).',
            'Découpe thermique proscrite : fumées de plomb volatilisées au-delà de 500 °C.',
            'Règle d’or : choisir le procédé le moins énergétique possible.',
          ],
        },
        {
          id: 'plomb-m5-l2',
          titre: 'Gestion des déchets contaminés au plomb',
          dureeMin: 13,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'Écailles de peinture, poussières d’aspiration, combinaisons et filtres usagés, boues de décapage : tous les déchets d’un chantier plomb sont classés déchets dangereux. Ils suivent une filière spécifique, avec conditionnement étanche (big-bags doublés ou fûts), étiquetage « déchets dangereux — plomb » et traçabilité par bordereau de suivi des déchets (BSD) jusqu’à l’installation de traitement autorisée.',
            },
            {
              kind: 'paragraphe',
              texte:
                'Sur le chantier, la gestion commence dès la production : les déchets sont ramassés au fur et à mesure à l’aspirateur de classe H ou manuellement en voie humide, jamais balayés à sec. Une zone de stockage temporaire dédiée, étanche et signalée, accueille les conditionnements fermés avant enlèvement. Le producteur du déchet — l’entreprise — reste responsable de sa filière jusqu’à l’élimination finale : le choix d’un collecteur agréé et la conservation des BSD pendant cinq ans ne sont pas optionnels.',
            },
            {
              kind: 'encadre',
              variante: 'reglementation',
              titre: 'Traçabilité obligatoire',
              texte:
                'Code de l’environnement, art. L. 541-2 et R. 541-45 : les déchets dangereux font l’objet d’un suivi par bordereau de suivi des déchets (BSD), conservé cinq ans. Mélange interdit avec les déchets non dangereux.',
            },
          ],
          pointsCles: [
            'Tous les déchets d’un chantier plomb sont des déchets dangereux.',
            'Conditionnement étanche, étiquetage et bordereau de suivi (BSD) obligatoires.',
            'Ramassage à la classe H ou en voie humide ; balayage à sec interdit.',
            'Le producteur reste responsable de la filière jusqu’à l’élimination finale.',
          ],
        },
      ],
    },
    {
      id: 'plomb-m6',
      titre: 'Confinement et contrôle d’empoussièrement',
      lecons: [
        {
          id: 'plomb-m6-l1',
          titre: 'Confinement de zone et sas de décontamination',
          dureeMin: 14,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'Sur les opérations fortement émettrices — grattage intensif, démolition de menuiseries plombées, intervention en milieu occupé — le confinement de la zone devient nécessaire. Il consiste à isoler physiquement le périmètre de travail par des parois étanches (bâches polyane, structures gonflables), maintenues en légère dépression par un extracteur à filtration absolue. L’air vicié est filtré avant rejet ; les poussières restent piégées dans la zone.',
            },
            {
              kind: 'paragraphe',
              texte:
                'Le sas de décontamination est la porte du confinement : un passage en deux ou trois compartiments (zone sale / zone de transition / zone propre) où l’opérateur retire sa tenue souillée, se dépoussière et se lave avant de ressortir. Tout ce qui entre ou sort — matériel, déchets, personnel — transite par le sas selon un protocole écrit. Un confinement sans sas rigoureux est un confinement illusoire : la contamination migre avec les vêtements et les outils.',
            },
            {
              kind: 'encadre',
              variante: 'a-retenir',
              titre: 'Le trio indissociable',
              texte:
                'Confinement efficace = parois étanches + dépression filtrée + sas de décontamination. Retirez un seul élément et le dispositif perd sa fonction : la dépression sans étanchéité aspire l’air propre, l’étanchéité sans sas laisse sortir la contamination.',
            },
          ],
          pointsCles: [
            'Confinement = parois étanches maintenues en légère dépression filtrée.',
            'Indispensable pour les opérations fortement émettrices ou en milieu occupé.',
            'Sas de décontamination en compartiments : seule voie d’entrée et de sortie.',
            'Protocole écrit pour le personnel, le matériel et les déchets.',
          ],
        },
        {
          id: 'plomb-m6-l2',
          titre: 'Contrôle d’empoussièrement et restitution des locaux',
          dureeMin: 14,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'Un protocole de confinement ne se déclare pas efficace : il se vérifie. Le contrôle d’empoussièrement mesure la concentration de plomb dans l’air en cours de travaux (mesurages de process, à la sortie du confinement et aux abords) pour détecter toute fuite. Des prélèvements de surface (frottis) complètent le dispositif en fin de chantier pour évaluer la contamination résiduelle du sol et des ouvrages.',
            },
            {
              kind: 'paragraphe',
              texte:
                'La restitution des locaux est l’étape finale : après retrait des protections et nettoyage approfondi à la filtration absolue, un mesurage de contrôle — réalisé par un organisme accrédité indépendant — atteste que la zone est rendue dans un état compatible avec sa réoccupation. Tant que ce levé de confinement n’est pas documenté, la zone reste balisée et interdite d’accès. Ce dossier de fin de travaux (mesurages, BSD, procès-verbal de restitution) engage la responsabilité de l’entreprise et protège le maître d’ouvrage.',
            },
            {
              kind: 'encadre',
              variante: 'reglementation',
              titre: 'Preuve avant réoccupation',
              texte:
                'Code du travail, art. R. 4412-27 : les contrôles de VLEP sont réalisés par un organisme accrédité. En pratique professionnelle, la restitution d’une zone confinée s’appuie sur un mesurage final de contrôle versé au dossier des ouvrages exécutés.',
            },
          ],
          pointsCles: [
            'Mesurages de process en cours de travaux : détection des fuites du confinement.',
            'Frottis de surface en fin de chantier : contamination résiduelle.',
            'Restitution conditionnée à un mesurage final par organisme accrédité.',
            'Dossier de fin de travaux : mesurages, BSD, procès-verbal de restitution.',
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
      id: 'plomb-f01',
      categorie: 'SANTÉ',
      question: 'Comment s’appelle la maladie professionnelle causée par l’exposition au plomb ?',
      options: ['La silicose', 'Le saturnisme', 'L’asbestose', 'La sidérose'],
      reponse: 1,
      explication:
        'Le saturnisme est l’intoxication par le plomb. Maladie professionnelle reconnue (tableau n° 1), elle provoque troubles digestifs, neurologiques, anémie et atteintes rénales.',
    },
    {
      id: 'plomb-f02',
      categorie: 'RÉGLEMENTATION',
      question: 'Depuis le décret n° 2026-253, quelle est la VLEP 8 heures du plomb inorganique ?',
      options: ['0,15 mg/m³', '0,10 mg/m³', '0,05 mg/m³', '0,01 mg/m³'],
      reponse: 2,
      explication:
        'Le décret n° 2026-253 fixe la VLEP 8 h du plomb inorganique à 0,05 mg/m³, un durcissement qui impose de réévaluer les mesures de prévention sur les chantiers.',
    },
    {
      id: 'plomb-f03',
      categorie: 'REPÉRAGE',
      question:
        'Avant quelle date de construction un bâtiment est-il présumé contenir du plomb dans ses peintures ?',
      options: ['1er janvier 1949', '1er janvier 1962', '1er juillet 1997', '1er janvier 2010'],
      reponse: 0,
      explication:
        'Le plomb est interdit dans les peintures depuis 1948. Tout bâtiment construit avant le 1er janvier 1949 est présumé contenir des peintures plombées tant qu’un repérage ne lève pas cette présomption.',
    },
    {
      id: 'plomb-f04',
      categorie: 'SANTÉ',
      question: 'Quelle est la principale voie d’exposition au plomb sur un chantier ?',
      options: [
        'Le contact cutané prolongé',
        'L’inhalation de poussières et de fumées',
        'L’exposition oculaire',
        'Le contact avec l’eau stagnante',
      ],
      reponse: 1,
      explication:
        'L’inhalation de poussières (grattage, ponçage) et de fumées (découpe thermique) représente l’essentiel de l’exposition. La voie digestive (mains souillées) complète le risque.',
    },
    {
      id: 'plomb-f05',
      categorie: 'REPÉRAGE',
      question: 'Que signifie le sigle CREP ?',
      options: [
        'Certificat de Retrait des Éléments Plombés',
        'Constat de Risque d’Exposition au Plomb',
        'Contrôle Réglementaire des Émissions de Plomb',
        'Compte-Rendu d’Évaluation de Prévention',
      ],
      reponse: 1,
      explication:
        'Le CREP (Constat de Risque d’Exposition au Plomb) identifie la présence de plomb dans les peintures. Il est obligatoire à la vente et à la location des logements d’avant 1949.',
    },
    {
      id: 'plomb-f06',
      categorie: 'PROTECTION INDIVIDUELLE',
      question:
        'Quelle classe de filtre est requise pour les travaux générant des poussières de plomb ?',
      options: ['FFP1', 'FFP2', 'P3', 'Aucun filtre spécifique'],
      reponse: 2,
      explication:
        'Les poussières de plomb sont des particules fines : seule la classe P3 (efficacité ≥ 99,95 %) est adaptée aux opérations émettrices comme le grattage ou le ponçage.',
    },
    {
      id: 'plomb-f07',
      categorie: 'PROTECTION COLLECTIVE',
      question:
        'Quelle technique réduit le plus l’émission de poussières lors du grattage d’une peinture plombée ?',
      options: [
        'Le grattage à sec rapide',
        'Le travail en voie humide',
        'Le soufflage à l’air comprimé',
        'Le brossage métallique',
      ],
      reponse: 1,
      explication:
        'La voie humide (pulvérisation d’eau avant et pendant le grattage) plaque les particules au sol et réduit fortement leur mise en suspension dans l’air.',
    },
    {
      id: 'plomb-f08',
      categorie: 'PROTECTION COLLECTIVE',
      question: 'Pourquoi la découpe au chalumeau est-elle proscrite sur des peintures au plomb ?',
      options: [
        'Elle déforme les supports métalliques',
        'Elle est trop lente pour les chantiers',
        'Elle volatilise le plomb en fumées très toxiques',
        'Elle nécessite un permis feu systématique',
      ],
      reponse: 2,
      explication:
        'Au-delà de 500 °C, le plomb se volatilise en fumées oxydées extrêmement fines, très toxiques et difficiles à filtrer. On lui substitue des procédés à chaleur tempérée ou mécaniques.',
    },
    {
      id: 'plomb-f09',
      categorie: 'SANTÉ',
      question: 'Que mesure la plombémie ?',
      options: [
        'La concentration de plomb dans l’air du chantier',
        'Le taux de plomb dans le sang',
        'La teneur en plomb des peintures',
        'La quantité de plomb dans les déchets',
      ],
      reponse: 1,
      explication:
        'La plombémie est le dosage du plomb dans le sang. Réalisée dans le cadre du suivi médical renforcé, elle traduit l’imprégnation réelle du travailleur.',
    },
    {
      id: 'plomb-f10',
      categorie: 'HYGIÈNE',
      question: 'Quelles activités sont interdites dans une zone de travail exposée au plomb ?',
      options: [
        'Parler et téléphoner',
        'Manger, boire et fumer',
        'S’asseoir et prendre des notes',
        'Porter une montre',
      ],
      reponse: 1,
      explication:
        'Manger, boire et fumer en zone exposée favorise l’ingestion de poussières de plomb via les mains souillées. Ces activités sont strictement interdites sur la zone.',
    },
    {
      id: 'plomb-f11',
      categorie: 'DÉCHETS',
      question: 'Comment sont classés les déchets d’un chantier plomb (écailles, poussières, combinaisons) ?',
      options: [
        'Déchets inertes',
        'Déchets non dangereux',
        'Déchets dangereux',
        'Déchets ménagers assimilés',
      ],
      reponse: 2,
      explication:
        'Contaminés au plomb, ces déchets sont dangereux : conditionnement étanche, étiquetage spécifique et bordereau de suivi des déchets (BSD) jusqu’à l’installation de traitement.',
    },
    {
      id: 'plomb-f12',
      categorie: 'PROTECTION INDIVIDUELLE',
      question: 'Comment la tenue de travail souillée doit-elle être gérée en fin de poste ?',
      options: [
        'Ramener à la maison pour lavage',
        'Retirée selon un protocole anti-dispersion et laissée sur site',
        'Secouée à l’air libre puis réutilisée',
        'Jetée avec les ordures ménagères',
      ],
      reponse: 1,
      explication:
        'La combinaison se retire du haut vers le bas en se roulant vers l’intérieur, dans le sas ou la zone prévue. Elle ne quitte jamais le site : risque de contamination du domicile.',
    },
    {
      id: 'plomb-f13',
      categorie: 'PRÉVENTION',
      question: 'Dans la hiérarchie des mesures de prévention, quelle est la priorité ?',
      options: [
        'Les équipements de protection individuelle',
        'Les protections collectives',
        'La signalisation de chantier',
        'Le suivi médical',
      ],
      reponse: 1,
      explication:
        'Les protections collectives (captage à la source, voie humide, confinement) agissent à la source et protègent tous les intervenants : elles priment toujours sur les EPI.',
    },
    {
      id: 'plomb-f14',
      categorie: 'RÉGLEMENTATION',
      question: 'Quelle est la première obligation de l’employeur face à un risque d’exposition au plomb ?',
      options: [
        'Acheter des masques FFP3',
        'Évaluer et documenter le risque',
        'Faire vacciner les salariés',
        'Assurer les locaux contre l’incendie',
      ],
      reponse: 1,
      explication:
        'L’évaluation du risque, documentée et actualisée, précède toute mesure : elle identifie les postes exposés et alimente le DUERP et le plan de prévention.',
    },
    {
      id: 'plomb-f15',
      categorie: 'REPÉRAGE',
      question: 'Qui peut réaliser le repérage plomb d’un bâtiment ?',
      options: [
        'N’importe quel chef de chantier',
        'Un opérateur de repérage certifié',
        'Le maître d’ouvrage lui-même',
        'Un architecte du patrimoine',
      ],
      reponse: 1,
      explication:
        'Le repérage plomb est réalisé par un opérateur certifié, notamment par fluorescence X, une méthode non destructive qui détecte le plomb sous les couches de peinture.',
    },
    {
      id: 'plomb-f16',
      categorie: 'ORGANISATION',
      question: 'Comment une zone de travaux au plomb doit-elle être matérialisée ?',
      options: [
        'Par un simple affichage à l’accueil du site',
        'Par balisage et signalisation, avec accès limité aux intervenants',
        'Par un marquage au sol au stylo',
        'Aucune matérialisation n’est requise',
      ],
      reponse: 1,
      explication:
        'Le balisage et la signalisation de la zone, avec limitation d’accès, protègent les autres corps d’état et les tiers de l’exposition aux poussières plombifères.',
    },
    {
      id: 'plomb-f17',
      categorie: 'SANTÉ',
      question: 'Que prévoit le suivi médical des travailleurs exposés au plomb ?',
      options: [
        'Un simple certificat annuel d’aptitude',
        'Un suivi individuel renforcé avec dosage de la plombémie',
        'Une radiographie pulmonaire semestrielle',
        'Aucun suivi particulier',
      ],
      reponse: 1,
      explication:
        'Le suivi individuel renforcé (Code du travail, art. R. 4624-23) comprend des visites rapprochées et le dosage périodique de la plombémie, indicateur d’imprégnation.',
    },
    {
      id: 'plomb-f18',
      categorie: 'RÉGLEMENTATION',
      question: 'Quelle population fait l’objet de restrictions d’affectation aux travaux au plomb ?',
      options: [
        'Les salariés de plus de 55 ans',
        'Les femmes enceintes et les jeunes travailleurs',
        'Les intérimaires uniquement',
        'Les cadres de chantier',
      ],
      reponse: 1,
      explication:
        'Le plomb traverse la barrière placentaire et affecte le développement : femmes enceintes et jeunes travailleurs font l’objet de restrictions d’affectation aux postes exposés.',
    },
    {
      id: 'plomb-f19',
      categorie: 'HYGIÈNE',
      question: 'Quel matériel utiliser pour le nettoyage d’une zone de travaux au plomb ?',
      options: [
        'Un balai sec',
        'Un souffleur',
        'Un aspirateur à filtration absolue (classe H)',
        'Un nettoyeur haute pression',
      ],
      reponse: 2,
      explication:
        'Seul l’aspirateur à filtration absolue (classe H) retient les particules fines de plomb. Balai sec et souffleur remettent les poussières en suspension.',
    },
    {
      id: 'plomb-f20',
      categorie: 'MESURAGES',
      question: 'Que doit faire l’employeur en cas de dépassement de la VLEP plomb ?',
      options: [
        'Attendre le prochain contrôle annuel',
        'Mettre immédiatement en œuvre des mesures correctives',
        'Changer la VLEP dans ses documents',
        'Doubler les pauses des salariés',
      ],
      reponse: 1,
      explication:
        'La VLEP est une obligation de résultat : tout dépassement impose des mesures correctives immédiates (arrêt de l’opération, renforcement des protections) et un nouveau contrôle.',
    },
  ],
  qcmIntermediaires: [
    {
      id: 'plomb-i01',
      categorie: 'MESURAGES',
      question: 'Qui réalise les mesurages d’empoussièrement de contrôle de la VLEP ?',
      options: [
        'Le chef de chantier avec un appareil étalonné',
        'Un organisme accrédité',
        'Le médecin du travail',
        'Le bureau d’études du maître d’œuvre',
      ],
      reponse: 1,
      explication:
        'Les contrôles de VLEP sont réalisés par un organisme accrédité, garant de la validité métrologique des prélèvements et analyses.',
    },
    {
      id: 'plomb-i02',
      categorie: 'DÉCHETS',
      question: 'Quel document assure la traçabilité des déchets dangereux de plomb ?',
      options: [
        'Le bon de livraison chantier',
        'Le bordereau de suivi des déchets (BSD)',
        'La facture du collecteur',
        'Le carnet de bord du chef de chantier',
      ],
      reponse: 1,
      explication:
        'Le BSD suit le déchet dangereux du producteur jusqu’à l’installation de traitement. Il est conservé cinq ans et engage la responsabilité de l’entreprise productrice.',
    },
    {
      id: 'plomb-i03',
      categorie: 'ORGANISATION',
      question: 'À quoi sert le sas de décontamination en zone confinée ?',
      options: [
        'À stocker les déchets',
        'À séparer zone souillée et zone propre lors des passages du personnel',
        'À faire sécher les peintures',
        'À ventiler le chantier',
      ],
      reponse: 1,
      explication:
        'Le sas, en compartiments (sale / transition / propre), est la seule voie de passage : le personnel y retire sa tenue souillée et se décontamine avant de ressortir.',
    },
    {
      id: 'plomb-i04',
      categorie: 'MESURAGES',
      question: 'Sur quelle durée la VLEP plomb est-elle exprimée ?',
      options: ['15 minutes', '1 heure', '8 heures', '1 semaine'],
      reponse: 2,
      explication:
        'La VLEP 8 h est une moyenne sur une journée de travail de 8 heures : les mesurages doivent couvrir une période représentative de l’exposition réelle du poste.',
    },
    {
      id: 'plomb-i05',
      categorie: 'PROTECTION INDIVIDUELLE',
      question: 'Sur quels critères choisit-on l’appareil de protection respiratoire ?',
      options: [
        'Le prix et la disponibilité',
        'Le niveau d’exposition évalué et la nature des particules',
        'Les préférences du salarié',
        'La couleur du chantier',
      ],
      reponse: 1,
      explication:
        'Le choix de l’APR dépend de l’évaluation du risque : concentration prévisible, nature des émissions (poussières, fumées) et durée de port. Sur opérations émettrices : filtre P3 minimum.',
    },
    {
      id: 'plomb-i06',
      categorie: 'ORGANISATION',
      question: 'En coactivité, comment les autres entreprises sont-elles informées du risque plomb ?',
      options: [
        'Par le bouche-à-oreille',
        'Par le plan de prévention et la signalisation de zone',
        'Par un courrier au siège social',
        'Elles n’ont pas à être informées',
      ],
      reponse: 1,
      explication:
        'Le plan de prévention formalise les risques partagés et les mesures coordonnées ; le balisage et l’affichage de zone informent au pied des travaux.',
    },
  ],
  qcmExpertes: [
    {
      id: 'plomb-e01',
      categorie: 'CONFINEMENT',
      question: 'Quel trio de mesures garantit l’efficacité d’un confinement de zone plomb ?',
      options: [
        'Bâches, rubalise, affichage',
        'Parois étanches, dépression filtrée, sas de décontamination',
        'Ventilation naturelle, masques FFP2, nettoyage hebdomadaire',
        'Clôture, gardien, registre d’entrée',
      ],
      reponse: 1,
      explication:
        'Le confinement repose sur trois piliers indissociables : étanchéité des parois, dépression maintenue par extraction filtrée (classe H), et sas de décontamination pour les passages.',
    },
    {
      id: 'plomb-e02',
      categorie: 'MESURAGES',
      question:
        'Un mesurage donne 0,04 mg/m³ avec une incertitude de ±30 %. Quelle conduite adopter ?',
      options: [
        'Aucune action : la valeur est sous la VLEP',
        'Traiter comme un risque de dépassement et renforcer la prévention',
        'Refaire le mesurage dans un an',
        'Diviser la valeur par deux',
      ],
      reponse: 1,
      explication:
        '0,04 mg/m³ + 30 % peut atteindre 0,052 mg/m³, au-dessus de la VLEP de 0,05 mg/m³. Une valeur proche du seuil, incertitude comprise, commande les mêmes actions qu’un dépassement.',
    },
    {
      id: 'plomb-e03',
      categorie: 'RÉGLEMENTATION',
      question: 'Quel document formalise la coordination en présence d’une entreprise extérieure ?',
      options: [
        'Le plan de prévention',
        'Le carnet de commandes',
        'Le règlement intérieur',
        'Le planning de travaux',
      ],
      reponse: 0,
      explication:
        'Le plan de prévention, obligatoire en coactivité, définit les mesures communes et coordonnées pour prévenir les risques, dont l’exposition au plomb.',
    },
    {
      id: 'plomb-e04',
      categorie: 'SANTÉ',
      question: 'Que peut décider le médecin du travail face à une plombémie élevée ?',
      options: [
        'Une amende pour le salarié',
        'Une restriction d’exposition ou un changement de poste',
        'Une vaccination d’urgence',
        'Une mise à pied conservatoire',
      ],
      reponse: 1,
      explication:
        'En cas d’imprégnation excessive, le médecin du travail propose une restriction temporaire d’exposition ou un changement de poste, dans le cadre du suivi individuel renforcé.',
    },
    {
      id: 'plomb-e05',
      categorie: 'CONFINEMENT',
      question: 'Qu’est-ce qui conditionne la restitution d’une zone confinée en fin de chantier plomb ?',
      options: [
        'Le feu vert verbal du client',
        'Un mesurage final de contrôle par organisme accrédité',
        'Le nettoyage visuel des surfaces',
        'L’expiration du délai contractuel',
      ],
      reponse: 1,
      explication:
        'La zone n’est restituée qu’après nettoyage approfondi et mesurage final par organisme accrédité, versé au dossier de fin de travaux avec les BSD et le procès-verbal.',
    },
    {
      id: 'plomb-e06',
      categorie: 'MESURAGES',
      question: 'Après un dépassement de VLEP, quelle démarche complète est attendue ?',
      options: [
        'Corriger puis oublier',
        'Analyser les causes, corriger, re-mesurer, informer médecine du travail et instances',
        'Arrêter définitivement le chantier',
        'Changer de salariés exposés',
      ],
      reponse: 1,
      explication:
        'Un dépassement impose une analyse des causes, des mesures correctives, un nouveau contrôle de vérification, et l’information du médecin du travail et des instances représentatives.',
    },
  ],
}
