import type { ThemeContent } from './types'

/* ------------------------------------------------------------------ */
/* Silice Cristalline — modules 1-4 (Essentiel), +5 (Complet), +6 (Premium) */
/* ------------------------------------------------------------------ */

export const SILICE: ThemeContent = {
  themeId: 'silice',
  modules: [
    {
      id: 'silice-m1',
      titre: 'Le risque silice : comprendre',
      lecons: [
        {
          id: 'silice-m1-l1',
          titre: 'La silice cristalline et la silicose',
          dureeMin: 12,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'La silice cristalline — quartz essentiellement — est le composant principal des matériaux minéraux du BTP : béton, granit, grès, brique, mortier, tuiles. Elle est classée cancérogène certain pour l’homme (groupe 1 du CIRC) lorsqu’elle est inhalée sous forme de poussières alvéolaires. Chaque découpe, chaque perçage, chaque ponçage de ces matériaux libère un nuage de particules dont les plus fines atteignent le fond des poumons.',
            },
            {
              kind: 'paragraphe',
              texte:
                'La maladie emblématique est la silicose : une fibrose pulmonaire irréversible qui raidit le poumon et provoque un essoufflement progressif, parfois mortel. À cela s’ajoutent le cancer bronchique, les bronchites chroniques et des pathologies auto-immunes associées. Contrairement à l’amiante, la silicose peut apparaître après seulement quelques années d’exposition intense : les tailleurs de pierre et opérateurs de découpe intensive sont touchés dès 40 ans lorsque la prévention fait défaut.',
            },
            {
              kind: 'encadre',
              variante: 'a-retenir',
              titre: 'Cancérogène certain',
              texte:
                'La silice cristalline alvéolaire est classée cancérogène certain (groupe 1 CIRC) et son traitement réglementaire est celui des agents cancérogènes : substitution systématiquement recherchée, exposition réduite au niveau le plus bas techniquement possible.',
            },
          ],
          pointsCles: [
            'Silice cristalline : composant du béton, de la pierre, de la brique, des mortiers.',
            'Cancérogène certain (groupe 1 CIRC) par inhalation de poussières alvéolaires.',
            'Silicose : fibrose pulmonaire irréversible, parfois après quelques années d’exposition intense.',
            'Traitement réglementaire en agent cancérogène : exposition la plus basse possible.',
          ],
        },
        {
          id: 'silice-m1-l2',
          titre: 'Où se trouve la silice sur un chantier ?',
          dureeMin: 11,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'La silice est partout où l’on travaille le minéral : découpe de béton et de granulats à la disqueuse, perçage et rainurage des murs, taille de pierre, ponçage de dalles, démolition, concassage de gravats, sablage de façades, fabrication de plans de travail en pierre ou en matériaux composites à haute teneur en quartz. Les teneurs varient : de 5 à 10 % dans un béton courant à plus de 90 % dans certaines pierres reconstituées.',
            },
            {
              kind: 'sous-titre',
              texte: 'Les opérations les plus émettrices',
            },
            {
              kind: 'liste',
              items: [
                'Découpe à sec à la disqueuse (béton, brique, pierre).',
                'Perçage et rainurage sans aspiration.',
                'Ponçage et surfaçage de dalles et chapes.',
                'Concassage, criblage et manutention de gravats.',
                'Sablage et grenaillage de supports minéraux.',
              ],
            },
            {
              kind: 'paragraphe',
              texte:
                'Le point critique : la fraction dangereuse est invisible. Les poussières alvéolaires, de moins de 10 micromètres, ne se voient pas à l’œil nu et restent en suspension des heures. L’absence de poussière visible ne signifie jamais l’absence de risque — seules les mesures de prévention systématiques protègent.',
            },
          ],
          pointsCles: [
            'Béton, pierre, brique, mortier : la silice est le risque minéral n° 1 du BTP.',
            'Découpe à sec, perçage, ponçage, concassage : opérations les plus émettrices.',
            'Teneurs très variables : de 5 % (béton) à plus de 90 % (pierres reconstituées).',
            'Le danger est invisible : poussières alvéolaires < 10 µm en suspension.',
          ],
        },
        {
          id: 'silice-m1-l3',
          titre: 'Poussières alvéolaires : le danger invisible',
          dureeMin: 11,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'Toutes les poussières ne se valent pas. Les grosses particules sont arrêtées par le nez et les voies aériennes supérieures. Les poussières alvéolaires — la fraction la plus fine — franchissent toutes les barrières naturelles et se déposent au fond des alvéoles, là où s’opère l’échange gazeux. C’est cette fraction, dite « alvéolaire », qui est mesurée par la VLEP et qui déclenche la silicose.',
            },
            {
              kind: 'paragraphe',
              texte:
                'Trois facteurs aggravants se combinent sur chantier : la finesse des particules générées par les outils thermiques ou à haute vitesse, la persistance en suspension dans les espaces clos ou mal ventilés, et la re-suspension des poussières déposées au sol par les passages et le nettoyage à sec. Un poste de découpe « propre » en apparence peut présenter un empoussièrement alvéolaire élevé plusieurs heures après la fin de l’opération.',
            },
            {
              kind: 'encadre',
              variante: 'a-retenir',
              titre: 'Invisible ne veut pas dire absent',
              texte:
                'Les poussières alvéolaires sont invisibles et restent en suspension des heures. Le nuage qu’on voit n’est pas le plus dangereux : c’est ce qu’on ne voit pas qui atteint les alvéoles. D’où le captage systématique, même quand « ça ne fait pas de poussière ».',
            },
          ],
          pointsCles: [
            'Fraction alvéolaire : particules fines qui atteignent le fond des poumons.',
            'C’est cette fraction qui est mesurée par la VLEP et qui provoque la silicose.',
            'Espaces clos, outils haute vitesse, nettoyage à sec : facteurs aggravants.',
            'La poussière visible n’est pas un indicateur fiable du risque.',
          ],
        },
      ],
    },
    {
      id: 'silice-m2',
      titre: 'Réglementation et VLEP',
      lecons: [
        {
          id: 'silice-m2-l1',
          titre: 'La VLEP de la silice cristalline : 0,05 mg/m³',
          dureeMin: 12,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'La VLEP 8 heures de la silice cristalline alvéolaire est fixée à 0,05 mg/m³ pour le quartz comme pour la cristobalite et la tridymite. Cette valeur contrainte — parmi les plus basses des poussières minérales — reflète la classification cancérogène de la substance. Elle s’applique à la fraction alvéolaire, celle qui pénètre jusqu’aux alvéoles pulmonaires.',
            },
            {
              kind: 'paragraphe',
              texte:
                'Pour l’employeur, l’existence d’une VLEP contrainte a des conséquences fortes : évaluation quantitative de l’exposition par mesurages, contrôle au moins annuel par organisme accrédité, et — parce que la silice est cancérogène — obligation de réduire l’exposition au niveau le plus bas techniquement possible, même en dessous de la VLEP. Respecter le seuil ne suffit pas : il faut viser le minimum atteignable.',
            },
            {
              kind: 'encadre',
              variante: 'reglementation',
              titre: 'Textes de référence',
              texte:
                'Code du travail, art. R. 4222-10 : VLEP 8 h silice cristalline alvéolaire = 0,05 mg/m³. Articles R. 4412-60 et suivants : mesures applicables aux agents cancérogènes — substitution prioritaire, exposition la plus basse techniquement possible.',
            },
          ],
          pointsCles: [
            'VLEP 8 h silice alvéolaire : 0,05 mg/m³ (quartz, cristobalite, tridymite).',
            'Valeur contrainte : contrôle au moins annuel par organisme accrédité.',
            'Agent cancérogène : exposition à réduire au plus bas niveau technique possible.',
            'La conformité à la VLEP ne dispense pas de chercher à faire mieux.',
          ],
        },
        {
          id: 'silice-m2-l2',
          titre: 'Obligations de l’employeur et mesurages',
          dureeMin: 12,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'Face au risque silice, la démarche de l’employeur suit l’ordre des principes généraux de prévention : d’abord évaluer (identifier les postes et opérations émettrices, quantifier par mesurage), puis supprimer ou substituer (procédé sans découpe, matériau moins siliceux), ensuite réduire à la source (voie humide, captage) et enfin protéger (EPI) et organiser (rotation, zones délimitées). Les EPI ne sont que le dernier maillon, jamais la solution unique.',
            },
            {
              kind: 'paragraphe',
              texte:
                'Les mesurages structurent la conformité : un premier mesurage établit le niveau d’exposition de référence des postes concernés ; les contrôles périodiques (au moins annuels lorsqu’un risque est identifié) vérifient la tenue des mesures de prévention. Les résultats sont consignés, communiqués aux travailleurs et au médecin du travail. Le suivi médical renforcé des salariés exposés complète le dispositif, avec surveillance radiologique et fonctionnelle respiratoire.',
            },
            {
              kind: 'encadre',
              variante: 'reglementation',
              titre: 'Cadre applicable',
              texte:
                'Code du travail, art. R. 4412-27 : contrôle de la VLEP au moins annuel par organisme accrédité. Article R. 4624-23 : suivi individuel renforcé des travailleurs exposés à la silice cristalline.',
            },
          ],
          pointsCles: [
            'Ordre de prévention : évaluer → substituer → réduire à la source → protéger.',
            'Mesurage de référence puis contrôles périodiques au moins annuels.',
            'Résultats consignés et communiqués aux salariés et au médecin du travail.',
            'Suivi médical renforcé des salariés exposés.',
          ],
        },
      ],
    },
    {
      id: 'silice-m3',
      titre: 'Techniques à faible émission',
      lecons: [
        {
          id: 'silice-m3-l1',
          titre: 'Le travail en voie humide',
          dureeMin: 12,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'La voie humide est la mesure de prévention la plus efficace et la plus simple contre les poussières de silice : un apport d’eau au point de contact entre l’outil et le matériau capte les particules dès leur formation et les plaque au sol sous forme de boue. Une découpe de béton à l’eau réduit l’empoussièrement alvéolaire de plus de 90 % par rapport à la découpe à sec.',
            },
            {
              kind: 'sous-titre',
              texte: 'Bien mettre en œuvre la voie humide',
            },
            {
              kind: 'liste',
              items: [
                'Alimentation en eau continue au point de coupe, débit suffisant dès le démarrage.',
                'Réglage du débit : assez pour mouiller la totalité de la zone de contact, pas plus.',
                'Gestion des boues : raclage et évacuation au fur et à mesure, avant séchage.',
                'Compatibilité électrique : outils et raccordements prévus pour l’eau.',
              ],
            },
            {
              kind: 'paragraphe',
              texte:
                'Attention au piège du séchage : les boues laissées sur place redeviennent des poussières alvéolaires une fois sèches, remises en suspension par les passages. La voie humide impose donc une gestion immédiate des boues — raclage, aspiration, évacuation — dans la foulée de l’opération.',
            },
          ],
          pointsCles: [
            'Voie humide : plus de 90 % de réduction de l’empoussièrement en découpe.',
            'Eau au point de contact, en continu, dès le démarrage de l’outil.',
            'Boues évacuées immédiatement : séchées, elles redeviennent des poussières.',
            'Vérifier la compatibilité électrique des outils avec l’eau.',
          ],
        },
        {
          id: 'silice-m3-l2',
          titre: 'Le captage à la source',
          dureeMin: 12,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'Lorsque la voie humide est impossible ou insuffisante, le captage à la source prend le relais : chaque outil émetteur (disqueuse, perforateur, ponceuse, scie) est raccordé à un aspirateur de chantier de classe M ou H, via un carter d’aspiration adapté qui coiffe la zone de travail de l’outil. La poussière est captée à sa naissance, avant toute dispersion dans l’air de la zone.',
            },
            {
              kind: 'paragraphe',
              texte:
                'L’efficacité du captage dépend de détails qui font toute la différence : un carter intègre et ajusté (un carter ouvert perd l’essentiel de son efficacité), un débit d’aspiration conforme aux préconisations de l’outil, des filtres entretenus et un sac de récupération vidé sans remise en suspension. Les aspirateurs de classe M sont le minimum pour les poussières minérales ; la classe H apporte une sécurité supplémentaire pour les expositions intenses.',
            },
            {
              kind: 'encadre',
              variante: 'a-retenir',
              titre: 'Classe M minimum',
              texte:
                'Pour les poussières de silice : aspirateur classe M minimum (classe H recommandée en exposition intense). Un aspirateur ménager ou un appareil sans classification recrache les particules les plus fines — exactement celles qu’il faut retenir.',
            },
          ],
          pointsCles: [
            'Captage à la source : carter d’aspiration raccordé à chaque outil émetteur.',
            'Aspirateur classe M minimum, classe H en exposition intense.',
            'Carter intègre et ajusté : condition de l’efficacité réelle.',
            'Entretien des filtres et vidange sans remise en suspension.',
          ],
        },
        {
          id: 'silice-m3-l3',
          titre: 'Choisir les outils et les procédés',
          dureeMin: 11,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'La prévention se joue dès le choix du procédé : une découpe peut être évitée (éléments préfabriqués aux bonnes dimensions), remplacée (cisaille ou grignoteuse au lieu de la disqueuse) ou déplacée (découpe en atelier ventilé et équipé plutôt que sur chantier). Chaque étape de cette réflexion réduit l’exposition avant même d’avoir à la traiter.',
            },
            {
              kind: 'paragraphe',
              texte:
                'À travail égal, les outils ne se valent pas : les machines récentes intègrent des raccords d’aspiration et des carters optimisés ; les disques et forets adaptés au matériau réduisent la poussière générée ; les outils électroportatifs à vitesse maîtrisée émettent moins que les outils thermiques. La logique d’achat et de location de matériel est un levier de prévention : exiger des équipements « prêts pour le captage » est aussi important que former les opérateurs.',
            },
            {
              kind: 'encadre',
              variante: 'a-retenir',
              titre: 'La meilleure poussière est celle qu’on ne produit pas',
              texte:
                'Hiérarchie des choix : éviter la découpe (préfabrication) > substituer le procédé (cisaille) > déporter en atelier > capter à la source sur chantier > protéger l’opérateur. Plus on agit en amont, moins il reste à gérer en aval.',
            },
          ],
          pointsCles: [
            'Éviter, substituer, déporter : la prévention se joue avant le captage.',
            'Préfabrication aux dimensions : zéro découpe sur chantier.',
            'Outils récents avec raccords d’aspiration et carters intégrés.',
            'Le choix du matériel est un acte de prévention à part entière.',
          ],
        },
      ],
    },
    {
      id: 'silice-m4',
      titre: 'Protection et organisation',
      lecons: [
        {
          id: 'silice-m4-l1',
          titre: 'Les appareils de protection respiratoire',
          dureeMin: 12,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'L’appareil de protection respiratoire (APR) est le dernier rempart, à porter en complément des mesures collectives, jamais à leur place. Pour les poussières de silice : demi-masque ou masque à filtre P3 minimum, masque à ventilation assistée pour les opérations longues ou très émettrices, appareil à adduction d’air pour les expositions extrêmes (sablage en espace confiné).',
            },
            {
              kind: 'paragraphe',
              texte:
                'L’efficacité d’un APR repose sur trois conditions souvent négligées : l’ajustage au visage (un poil de barbe rompt l’étanchéité et annule la protection), l’entretien et le changement des filtres selon les préconisations, et la formation au port — mise en place, test d’étanchéité, retrait sans contamination. Un masque mal porté donne un faux sentiment de sécurité : l’opérateur s’expose en se croyant protégé.',
            },
            {
              kind: 'encadre',
              variante: 'a-retenir',
              titre: 'Barbe = fuite',
              texte:
                'L’étanchéité d’un masque se joue au contact peau-joint : une barbe, même courte, crée des fuites qui annulent la protection nominale. Visage rasé de près, test d’étanchéité à chaque mise en place.',
            },
          ],
          pointsCles: [
            'Filtre P3 minimum pour les poussières de silice ; ventilation assistée si intense.',
            'L’APR complète les mesures collectives, il ne les remplace pas.',
            'Ajustage au visage : barbe interdite, test d’étanchéité à chaque port.',
            'Entretien et changement des filtres selon préconisations fabricant.',
          ],
        },
        {
          id: 'silice-m4-l2',
          titre: 'Organiser le chantier pour limiter les expositions',
          dureeMin: 11,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'L’organisation du chantier est un levier de prévention puissant et gratuit : délimiter la zone de découpe à l’écart des autres postes, orienter les rejets et le vent, éloigner les postes non concernés, interdire l’accès aux tiers pendant les opérations émettrices. Un simple repositionnement de la zone de découpe divise souvent l’exposition des autres corps d’état.',
            },
            {
              kind: 'paragraphe',
              texte:
                'Côté planning : phaser les opérations émettrices sur des créneaux dédiés, appliquer la rotation des opérateurs sur les postes les plus exposants, nettoyer au fil de l’eau — littéralement : aspiration classe M ou lavage, jamais de balayage à sec ni de soufflage. Enfin, l’information de chantier (consignes affichées, accueil de poste) garantit que chacun connaît les zones, les interdits et les équipements exigés.',
            },
            {
              kind: 'encadre',
              variante: 'a-retenir',
              titre: 'Le réflexe des 3 zones',
              texte:
                'Zone de découpe délimitée et signalée, zone tampon sans personnel, zone de travail générale protégée. Plus l’organisation spatiale est claire, moins les protections individuelles sont sollicitées.',
            },
          ],
          pointsCles: [
            'Zone de découpe délimitée, éloignée, signalée ; accès interdit aux tiers.',
            'Phasage et rotation des opérateurs sur les postes exposants.',
            'Nettoyage par aspiration classe M ou lavage — jamais de balayage à sec.',
            'Information de chantier : zones, interdits, équipements exigés.',
          ],
        },
      ],
    },
    {
      id: 'silice-m5',
      titre: 'Études de cas chantier',
      lecons: [
        {
          id: 'silice-m5-l1',
          titre: 'Cas pratique : découpe de béton en espace urbain',
          dureeMin: 13,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'Contexte : découpe d’une dalle béton en rez-de-chaussée pour une trémie d’escalier, immeuble occupé, deux opérateurs, durée estimée deux jours. Analyse du risque : matériau siliceux, espace semi-clos, présence d’occupants au-dessus, opération très émettrice. La découpe à sec est exclue d’office : le nuage alvéolaire contaminerait tout le niveau.',
            },
            {
              kind: 'sous-titre',
              texte: 'La solution mise en œuvre',
            },
            {
              kind: 'liste',
              items: [
                'Scie à sol ou disqueuse avec alimentation en eau réglée au point de coupe.',
                'Zone balisée et signalée, accès interdit, occupants informés.',
                'Ventilation de la zone et extraction filtrée pendant les découpes.',
                'APR à filtre P3 portés en complément, ajustage vérifié.',
                'Boues raclées et évacuées en fin de chaque séquence ; nettoyage humide final.',
              ],
            },
            {
              kind: 'paragraphe',
              texte:
                'Résultat : mesurage de contrôle en cours de chantier conforme à la VLEP (0,05 mg/m³), aucune plainte des occupants, planning tenu. Leçon du cas : la combinaison voie humide + zone + ventilation + APR rend l’opération la plus émettrice du BTP compatible avec un immeuble occupé.',
            },
          ],
          pointsCles: [
            'Découpe à sec exclue en espace occupé : voie humide obligatoire.',
            'Zone balisée, occupants informés, ventilation et extraction filtrées.',
            'APR P3 en complément des mesures collectives.',
            'Mesurage de contrôle : la preuve que le dispositif fonctionne.',
          ],
        },
        {
          id: 'silice-m5-l2',
          titre: 'Cas pratique : ponçage et ravalement de façade',
          dureeMin: 13,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'Contexte : ravalement d’une façade en pierre de taille avec ponçage des parements dégradés, échafaudage en milieu urbain dense, durée trois semaines. Analyse : pierre à forte teneur en quartz, ponçage mécanique quotidien, exposition des opérateurs ET du voisinage, poussières visibles en contrebas.',
            },
            {
              kind: 'sous-titre',
              texte: 'La solution mise en œuvre',
            },
            {
              kind: 'liste',
              items: [
                'Ponceuses raccordées à des aspirateurs classe M avec carters d’aspiration intégrés.',
                'Échafaudage bâché côté rue pour contenir la diffusion.',
                'Rotation des opérateurs sur le poste de ponçage (demi-journées alternées).',
                'Masques à ventilation assistée P3 pour les ponceurs.',
                'Nettoyage quotidien des plateaux à l’aspiration, relevés d’empoussièrement hebdomadaires.',
              ],
            },
            {
              kind: 'paragraphe',
              texte:
                'Résultat : empoussièrement aux postes divisé par huit par rapport au ponçage non équipé mesuré en début de chantier ; aucune poussière signalée côté rue après bâchage. Leçon du cas : le captage à la source sur ponceuse est mature et efficace — c’est le défaut de raccordement, pas la technique, qui fait échouer la prévention.',
            },
          ],
          pointsCles: [
            'Ponceuses systématiquement raccordées : aspirateur classe M + carter.',
            'Bâchage de l’échafaudage : protection du voisinage.',
            'Rotation des postes : diviser la durée d’exposition individuelle.',
            'Mesurages en cours de chantier : piloter la prévention par la preuve.',
          ],
        },
      ],
    },
    {
      id: 'silice-m6',
      titre: 'Expertise captage et interprétation des mesurages',
      lecons: [
        {
          id: 'silice-m6-l1',
          titre: 'Dimensionner un système d’aspiration de chantier',
          dureeMin: 14,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'Un captage efficace se dimensionne, il ne s’improvise pas. Les paramètres clés : le débit d’air requis à l’outil (donnée fabricant, souvent 60 à 150 m³/h pour un électroportatif), la vitesse de capture au point d’émission, la perte de charge du réseau (flexibles, coudes, longueur) et la classe de filtration exigée (M minimum, H si exposition intense). Un aspirateur sous-dimensionné donne l’illusion du captage : le carter est là, la poussière s’échappe.',
            },
            {
              kind: 'paragraphe',
              texte:
                'Pour les installations fixes ou semi-fixes (atelier de découpe, poste de surfaçage), le raisonnement s’étend : nombre de postes simultanés, dépression disponible au point le plus défavorisé, séparation cyclonique en amont pour les gros débits de matière, rejet à l’extérieur après filtration. Les contrôles périodiques du réseau (dépression aux prises, état des filtres, colmatage) font partie du système : un réseau encrassé perd la moitié de son débit sans signal visible.',
            },
            {
              kind: 'encadre',
              variante: 'a-retenir',
              titre: 'Les 4 chiffres du captage',
              texte:
                'Débit à l’outil, vitesse de capture, perte de charge du réseau, classe de filtration. Si l’un des quatre est sous-dimensionné, le système échoue silencieusement : le carter est coiffé, la poussière s’échappe.',
            },
          ],
          pointsCles: [
            'Dimensionner : débit outil, vitesse de capture, pertes de charge, filtration.',
            'Aspirateur classe M minimum, H en exposition intense.',
            'Contrôles périodiques : dépression, filtres, colmatage du réseau.',
            'Un captage sous-dimensionné protège en apparence seulement.',
          ],
        },
        {
          id: 'silice-m6-l2',
          titre: 'Interpréter un mesurage d’empoussièrement',
          dureeMin: 14,
          contenu: [
            {
              kind: 'paragraphe',
              texte:
                'Un bulletin de mesurage silice se lit méthodiquement : la fraction mesurée (alvéolaire), la durée de prélèvement et sa représentativité du poste, le résultat en mg/m³ avec son incertitude élargie, la méthode d’analyse (diffraction des rayons X ou infrarouge pour doser la silice cristalline dans la poussière prélevée). La comparaison à la VLEP de 0,05 mg/m³ se fait sur le résultat rapporté à 8 heures, en tenant compte de l’incertitude.',
            },
            {
              kind: 'paragraphe',
              texte:
                'L’interprétation débouche sur une décision : conformité franche (résultat + incertitude sous la VLEP) → poursuite avec contrôles périodiques ; zone grise (résultat proche du seuil) → renforcement des mesures et re-mesurage rapproché ; dépassement → arrêt de l’organisation actuelle, analyse des causes (captage, voie humide, pratiques), correction, nouveau mesurage de vérification. Le mesurage n’est pas une formalité : c’est l’outil de pilotage qui transforme la prévention en résultats mesurés.',
            },
            {
              kind: 'encadre',
              variante: 'reglementation',
              titre: 'Métrologie normalisée',
              texte:
                'Code du travail, art. R. 4412-27 : mesurages par organisme accrédité. Norme NF EN 689 (stratégie de mesurage) et méthodes d’analyse DRX/IR pour le dosage de la silice cristalline dans la fraction alvéolaire.',
            },
          ],
          pointsCles: [
            'Lire : fraction alvéolaire, durée, incertitude, méthode d’analyse.',
            'Comparer à la VLEP 8 h en intégrant l’incertitude de mesure.',
            'Trois issues : conformité, zone grise (renforcement), dépassement (arrêt-correction).',
            'Le mesurage pilote la prévention : décision fondée sur la preuve.',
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
      id: 'silice-f01',
      categorie: 'SANTÉ',
      question: 'Comment la silice cristalline est-elle classée par le CIRC ?',
      options: [
        'Substance sans danger classé',
        'Cancérogène certain pour l’homme (groupe 1)',
        'Simple irritant',
        'Allergène modéré',
      ],
      reponse: 1,
      explication:
        'Les poussières alvéolaires de silice cristalline sont classées cancérogène certain pour l’homme (groupe 1 du CIRC) : cancer bronchique et silicose sont les risques majeurs.',
    },
    {
      id: 'silice-f02',
      categorie: 'RÉGLEMENTATION',
      question: 'Quelle est la VLEP 8 heures de la silice cristalline alvéolaire ?',
      options: ['0,5 mg/m³', '0,1 mg/m³', '0,05 mg/m³', '1 mg/m³'],
      reponse: 2,
      explication:
        'La VLEP 8 h de la silice cristalline alvéolaire est de 0,05 mg/m³ (Code du travail, art. R. 4222-10), pour le quartz comme pour la cristobalite et la tridymite.',
    },
    {
      id: 'silice-f03',
      categorie: 'SANTÉ',
      question: 'Quelle maladie pulmonaire irréversible est causée par la silice cristalline ?',
      options: ['La silicose', 'Le saturnisme', 'L’asbestose', 'La grippe du soudeur'],
      reponse: 0,
      explication:
        'La silicose est une fibrose pulmonaire irréversible provoquée par l’inhalation de poussières alvéolaires de silice cristalline. Elle peut évoluer même après la fin de l’exposition.',
    },
    {
      id: 'silice-f04',
      categorie: 'RISQUE',
      question: 'Quels matériaux contiennent de la silice cristalline ?',
      options: [
        'Le bois et le plâtre uniquement',
        'Le béton, la pierre, la brique et les mortiers',
        'Les peintures acryliques',
        'Les isolants synthétiques',
      ],
      reponse: 1,
      explication:
        'Béton, granit, grès, brique, mortier, tuiles : la silice est le composant principal des matériaux minéraux du BTP, de 5 % (béton) à plus de 90 % (pierres reconstituées).',
    },
    {
      id: 'silice-f05',
      categorie: 'RISQUE',
      question: 'Pourquoi les poussières alvéolaires sont-elles les plus dangereuses ?',
      options: [
        'Elles piquent les yeux',
        'Elles atteignent le fond des poumons et y restent',
        'Elles ont une odeur forte',
        'Elles tachent les vêtements',
      ],
      reponse: 1,
      explication:
        'Les particules alvéolaires (< 10 µm) franchissent les barrières naturelles des voies aériennes et se déposent dans les alvéoles, là où s’opère l’échange gazeux.',
    },
    {
      id: 'silice-f06',
      categorie: 'TECHNIQUES',
      question: 'Quelle technique réduit de plus de 90 % l’empoussièrement d’une découpe de béton ?',
      options: [
        'La découpe rapide à sec',
        'Le travail en voie humide',
        'Le soufflage au compresseur',
        'Le travail de nuit',
      ],
      reponse: 1,
      explication:
        'La voie humide capte les particules au point de coupe et les plaque au sol : plus de 90 % de réduction de l’empoussièrement alvéolaire par rapport à la découpe à sec.',
    },
    {
      id: 'silice-f07',
      categorie: 'TECHNIQUES',
      question: 'Quelle classe d’aspirateur est le minimum requis pour les poussières de silice ?',
      options: ['Classe L', 'Classe M', 'Classe standard ménagère', 'Aucune classe requise'],
      reponse: 1,
      explication:
        'Classe M minimum (H recommandée en exposition intense) : les aspirateurs de classe inférieure recrachent les particules les plus fines, exactement celles qu’il faut retenir.',
    },
    {
      id: 'silice-f08',
      categorie: 'PROTECTION INDIVIDUELLE',
      question: 'Quelle classe de filtre est requise pour la protection respiratoire contre la silice ?',
      options: ['FFP1', 'FFP2', 'P3', 'Filtre à charbon simple'],
      reponse: 2,
      explication:
        'Filtre P3 minimum pour les poussières de silice ; masque à ventilation assistée pour les opérations longues ou très émettrices, adduction d’air pour les expositions extrêmes.',
    },
    {
      id: 'silice-f09',
      categorie: 'PROTECTION INDIVIDUELLE',
      question: 'Pourquoi la barbe est-elle incompatible avec le port d’un masque respiratoire ?',
      options: [
        'Pour des raisons d’hygiène visuelle',
        'Elle rompt l’étanchéité du joint facial et annule la protection',
        'Elle s’emmêle dans les sangles',
        'Aucune raison, c’est un mythe',
      ],
      reponse: 1,
      explication:
        'L’étanchéité se joue au contact peau-joint : même courte, une barbe crée des fuites qui réduisent à néant la protection nominale du masque. Visage rasé de près obligatoire.',
    },
    {
      id: 'silice-f10',
      categorie: 'ORGANISATION',
      question: 'Comment nettoyer une zone après des travaux générant des poussières de silice ?',
      options: [
        'Balayage à sec énergique',
        'Soufflage à l’air comprimé',
        'Aspiration classe M ou lavage humide',
        'Aération seule pendant la nuit',
      ],
      reponse: 2,
      explication:
        'Balai sec et souffleur remettent les poussières alvéolaires en suspension. Seuls l’aspirateur classe M et le nettoyage humide capturent réellement les particules.',
    },
    {
      id: 'silice-f11',
      categorie: 'RISQUE',
      question: 'Que signifie l’absence de poussière visible sur un poste de découpe ?',
      options: [
        'Le risque est nul',
        'Rien : les poussières alvéolaires dangereuses sont invisibles',
        'Le matériau ne contient pas de silice',
        'Les mesurages sont inutiles',
      ],
      reponse: 1,
      explication:
        'Les poussières alvéolaires, invisibles à l’œil nu, restent en suspension des heures. L’absence de nuage visible ne dit rien de l’empoussièrement réel du poste.',
    },
    {
      id: 'silice-f12',
      categorie: 'PRÉVENTION',
      question: 'Dans l’ordre des mesures de prévention, que privilégier en premier ?',
      options: [
        'Distribuer des masques',
        'Éviter ou substituer l’opération émettrice',
        'Mettre un affichage',
        'Allonger les pauses',
      ],
      reponse: 1,
      explication:
        'La hiérarchie : éviter (préfabrication), substituer (cisaille plutôt que disqueuse), réduire à la source (voie humide, captage), puis seulement protéger par les EPI.',
    },
    {
      id: 'silice-f13',
      categorie: 'TECHNIQUES',
      question: 'Que devient la boue de découpe laissée à sécher sur le chantier ?',
      options: [
        'Elle se solidifie sans danger',
        'Elle redevient des poussières alvéolaires remises en suspension',
        'Elle fertilise le sol',
        'Elle disparaît toute seule',
      ],
      reponse: 1,
      explication:
        'Sèches, les boues de découpe redeviennent des poussières fines remises en suspension par les passages. D’où l’évacuation immédiate des boues dans la foulée de l’opération.',
    },
    {
      id: 'silice-f14',
      categorie: 'RÉGLEMENTATION',
      question: 'À quelle fréquence minimale la VLEP silice est-elle contrôlée quand un risque est identifié ?',
      options: ['Tous les 5 ans', 'Tous les 2 ans', 'Au moins une fois par an', 'Jamais'],
      reponse: 2,
      explication:
        'Code du travail, art. R. 4412-27 : contrôle de la VLEP au moins annuel par organisme accrédité lorsqu’un risque d’exposition est identifié.',
    },
    {
      id: 'silice-f15',
      categorie: 'ORGANISATION',
      question: 'Quelle organisation réduit l’exposition individuelle sur un poste très émetteur ?',
      options: [
        'La rotation des opérateurs',
        'Le travail le dimanche',
        'La suppression des pauses',
        'Le doublement de l’effectif sur le poste',
      ],
      reponse: 0,
      explication:
        'La rotation répartit la durée d’exposition entre plusieurs opérateurs : chacun passe moins de temps sur le poste émetteur, réduisant sa dose journalière.',
    },
    {
      id: 'silice-f16',
      categorie: 'SANTÉ',
      question: 'Quel suivi médical concerne les travailleurs exposés à la silice ?',
      options: [
        'Aucun suivi spécifique',
        'Un suivi individuel renforcé avec surveillance respiratoire',
        'Uniquement une prise de sang annuelle',
        'Un contrôle de la vue',
      ],
      reponse: 1,
      explication:
        'Suivi individuel renforcé (art. R. 4624-23) : visites rapprochées et surveillance radiologique et fonctionnelle respiratoire des travailleurs exposés.',
    },
    {
      id: 'silice-f17',
      categorie: 'TECHNIQUES',
      question: 'Quel procédé substituer à la disqueuse pour couper une brique quand c’est possible ?',
      options: [
        'La cisaille ou la grignoteuse',
        'Le chalumeau',
        'Le marteau-piqueur à pleine main',
        'La scie à main à sec',
      ],
      reponse: 0,
      explication:
        'Cisaille et grignoteuse coupent par écrasement localisé, sans projection de poussières fines : la substitution du procédé est une mesure de prévention de premier rang.',
    },
    {
      id: 'silice-f18',
      categorie: 'RISQUE',
      question: 'Quelle teneur en quartz peuvent atteindre les pierres reconstituées (agglomérés) ?',
      options: ['Moins de 1 %', 'Environ 5 %', 'Plus de 90 %', '0 %, elles sont sans silice'],
      reponse: 2,
      explication:
        'Les pierres reconstituées à haute teneur en quartz dépassent 90 % de silice cristalline : leur découpe est parmi les opérations les plus exposantes du secteur.',
    },
    {
      id: 'silice-f19',
      categorie: 'MESURAGES',
      question: 'Qui réalise les contrôles réglementaires de la VLEP silice ?',
      options: [
        'Le chef de chantier',
        'Un organisme accrédité',
        'Le fournisseur d’EPI',
        'L’opérateur lui-même',
      ],
      reponse: 1,
      explication:
        'Les contrôles de VLEP sont réalisés par un organisme accrédité, garant de la validité des prélèvements et du dosage de la silice cristalline (DRX ou infrarouge).',
    },
    {
      id: 'silice-f20',
      categorie: 'PRÉVENTION',
      question: 'Un employeur respecte la VLEP silice. A-t-il rempli toute son obligation ?',
      options: [
        'Oui, totalement',
        'Non : en agent cancérogène, l’exposition doit être réduite au niveau le plus bas techniquement possible',
        'Oui, s’il archive le mesurage',
        'Oui, si les salariés signent une décharge',
      ],
      reponse: 1,
      explication:
        'La silice est cancérogène : la conformité à la VLEP est un minimum. Le Code du travail impose de réduire l’exposition au niveau le plus bas techniquement possible.',
    },
  ],
  qcmIntermediaires: [
    {
      id: 'silice-i01',
      categorie: 'MESURAGES',
      question: 'Quelles méthodes dosent la silice cristalline dans les poussières prélevées ?',
      options: [
        'La pesée simple',
        'La diffraction des rayons X ou l’infrarouge',
        'Le pH-mètre',
        'La loupe binoculaire',
      ],
      reponse: 1,
      explication:
        'Le dosage de la silice cristalline dans la fraction alvéolaire prélevée s’effectue par diffraction des rayons X (DRX) ou spectroscopie infrarouge, en laboratoire accrédité.',
    },
    {
      id: 'silice-i02',
      categorie: 'TECHNIQUES',
      question: 'Quels paramètres dimensionnent un système de captage à la source ?',
      options: [
        'La couleur du carter et le prix',
        'Débit à l’outil, vitesse de capture, pertes de charge, classe de filtration',
        'Le nombre de prises électriques',
        'La marque de la disqueuse',
      ],
      reponse: 1,
      explication:
        'Les quatre paramètres d’un captage efficace : débit requis à l’outil, vitesse de capture au point d’émission, pertes de charge du réseau, classe de filtration (M minimum).',
    },
    {
      id: 'silice-i03',
      categorie: 'MESURAGES',
      question: 'Un mesurage donne 0,04 mg/m³ avec ±30 % d’incertitude. Quelle décision ?',
      options: [
        'Conformité acquise, aucune action',
        'Zone grise : renforcer les mesures et re-mesurer rapidement',
        'Arrêt définitif du chantier',
        'Ignorer l’incertitude',
      ],
      reponse: 1,
      explication:
        '0,04 + 30 % peut atteindre 0,052 mg/m³, au-dessus de la VLEP de 0,05 mg/m³. La zone grise impose renforcement des mesures et mesurage de vérification rapproché.',
    },
    {
      id: 'silice-i04',
      categorie: 'PROTECTION INDIVIDUELLE',
      question: 'Quel APR privilégier pour un ponçage intensif de plusieurs heures ?',
      options: [
        'Un masque papier FFP1',
        'Un masque à ventilation assistée avec filtre P3',
        'Un foulard humide',
        'Un masque chirurgical',
      ],
      reponse: 1,
      explication:
        'Opération longue et très émettrice : ventilation assistée P3, qui réduit la fatigue respiratoire et garantit le débit filtré en continu.',
    },
    {
      id: 'silice-i05',
      categorie: 'ORGANISATION',
      question: 'Pourquoi bâcher un échafaudage lors d’un ponçage de façade en milieu urbain ?',
      options: [
        'Pour la décoration',
        'Pour contenir la diffusion des poussières vers la rue et le voisinage',
        'Pour faire de l’ombre',
        'Pour cacher le chantier',
      ],
      reponse: 1,
      explication:
        'Le bâchage de l’échafaudage est une protection collective envers les tiers : il contient les poussières de silice dans la zone de travail et protège riverains et passants.',
    },
    {
      id: 'silice-i06',
      categorie: 'PRÉVENTION',
      question: 'Quelle stratégie élimine complètement le risque d’une découpe ?',
      options: [
        'La découper plus vite',
        'Faire préfabriquer les éléments aux dimensions en atelier',
        'Découper de nuit',
        'Porter deux masques',
      ],
      reponse: 1,
      explication:
        'La préfabrication aux dimensions supprime la découpe sur chantier : c’est la mesure de prévention la plus efficace — la meilleure poussière est celle qu’on ne produit pas.',
    },
  ],
  qcmExpertes: [
    {
      id: 'silice-e01',
      categorie: 'MESURAGES',
      question: 'Que vérifie en priorité l’expert qui lit un bulletin de mesurage silice ?',
      options: [
        'La police de caractère du document',
        'La fraction mesurée, la durée représentative, l’incertitude et la méthode d’analyse',
        'Le nom du technicien',
        'Le prix du mesurage',
      ],
      reponse: 1,
      explication:
        'Lecture experte : fraction alvéolaire confirmée, prélèvement représentatif du poste, incertitude élargie intégrée à la comparaison VLEP, méthode DRX/IR accréditée.',
    },
    {
      id: 'silice-e02',
      categorie: 'TECHNIQUES',
      question: 'Un réseau d’aspiration centralisé perd la moitié de son débit. Cause la plus fréquente ?',
      options: [
        'Une usure invisible des flexibles',
        'Le colmatage progressif des filtres et du réseau, sans signal visible',
        'Une coupure de courant générale',
        'Un défaut de peinture des flexibles',
      ],
      reponse: 1,
      explication:
        'Colmatage des filtres et encrassement du réseau réduisent le débit silencieusement. D’où les contrôles périodiques : dépression aux prises, état des filtres, maintenance.',
    },
    {
      id: 'silice-e03',
      categorie: 'RÉGLEMENTATION',
      question: 'Que prévoit le régime des agents cancérogènes pour la silice ?',
      options: [
        'Uniquement un affichage',
        'Substitution prioritaire et exposition au niveau le plus bas techniquement possible',
        'Une prime de risque',
        'Une retraite automatique à 50 ans',
      ],
      reponse: 1,
      explication:
        'Code du travail, art. R. 4412-60 et suivants : substitution systématiquement recherchée, procédés clos ou captage, exposition réduite au plus bas niveau technique.',
    },
    {
      id: 'silice-e04',
      categorie: 'MESURAGES',
      question: 'Après un dépassement de VLEP silice, quelle séquence est correcte ?',
      options: [
        'Attendre le contrôle annuel suivant',
        'Arrêt de l’organisation, analyse des causes, correction, nouveau mesurage de vérification',
        'Changer le seuil dans les documents',
        'Remplacer les opérateurs exposés',
      ],
      reponse: 1,
      explication:
        'Dépassement = pilotage par la preuve : on stoppe l’organisation défaillante, on analyse (captage, voie humide, pratiques), on corrige, puis on vérifie par un nouveau mesurage.',
    },
    {
      id: 'silice-e05',
      categorie: 'TECHNIQUES',
      question: 'Pour un atelier de découpe multi-postes, que calcule-t-on en priorité ?',
      options: [
        'La couleur des murs',
        'La dépression disponible au point le plus défavorisé avec tous les postes en service',
        'Le nombre de fenêtres',
        'La hauteur sous plafond',
      ],
      reponse: 1,
      explication:
        'En réseau multi-postes, on dimensionne pour le point le plus défavorisé (le plus éloigné) avec tous les postes simultanés : c’est là que la dépression est la plus faible.',
    },
    {
      id: 'silice-e06',
      categorie: 'SANTÉ',
      question: 'Pourquoi la silicose peut-elle évoluer après la fin de l’exposition ?',
      options: [
        'Elle ne peut pas, c’est faux',
        'Les particules déposées dans les alvéoles y restent et la fibrose peut progresser',
        'Par effet placebo',
        'Par transmission virale',
      ],
      reponse: 1,
      explication:
        'Les particules alvéolaires ne s’éliminent pas : la réaction fibreuse peut progresser après l’arrêt de l’exposition. D’où l’importance du suivi post-professionnel.',
    },
  ],
}
