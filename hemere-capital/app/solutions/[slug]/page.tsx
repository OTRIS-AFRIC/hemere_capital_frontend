"use client";

import React from "react";
import { PageTransition } from "@/components/motion/PageTransition";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useParams, useRouter } from "next/navigation";
import { FadeIn } from "@/components/motion/FadeIn";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowUpRight, Award, ShieldCheck } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

// Base de données locale contenant les longs textes initiaux
const solutionsData: Record<string, any> = {
    "assurance-vie": {
        title: "L’assurance-vie : Performance, souplesse & transmission",
        intro: "Avec plus de 2 100 milliards d’euros d’encours en France, l’assurance-vie reste la pierre angulaire de la structuration patrimoniale. Chez HEMERE CAPITAL, nous en faisons bien plus qu’un simple placement : un instrument d’ingénierie sur mesure, au service de vos objectifs de vie.",
        points: [
            { label: "Une allocation pensée pour le long terme", text: "Chaque contrat est structuré en cohérence avec votre horizon d’investissement, votre profil de risque et votre situation fiscale. Nous concevons des allocations évolutives, capables de s’adapter aux cycles de marché et à l’évolution de vos projets personnels ou professionnels." },
            { label: "Un univers d’investissement élargi", text: "Grâce à sa souplesse intrinsèque, l’assurance-vie permet une diversification fine sur l’ensemble des classes d’actifs (Supports sécurisés ; Marchés actions ; Immobilier ; Capital-investissement)" },
            { label: "Un cadre fiscal et successoral optimisé", text: "Au-delà de la performance, la puissance de l’assurance-vie réside dans son architecture patrimoniale. Son régime fiscal privilégié permet d’optimiser la taxation des gains, tandis que ses mécanismes de transmission offrent un cadre efficient, souple et sécurisé pour organiser le passage de patrimoine entre générations." }
        ],
        compliance: "Les performances passées ne présagent pas des performances futures et peuvent être instables dans le temps.",
        ctaText: "Étudier mon profil de risque",
        images: {
            hero: "/a-vieportrait.jpg",
            context: "/a-vie-paysage.jpg"
        }
    },
    "contrat-capitalisation": {
        title: "Contrat de Capitalisation : L’art de transmettre sans rupture",
        intro: "Instrument rare et intemporel, le contrat de capitalisation se situe à la croisée de la gestion financière et de l’ingénierie patrimoniale. Son principe fondateur : la continuité. Un capital qui ne s’éteint pas, mais qui se prolonge, s’organise et se transmet dans la durée.",
        points: [
            { label: "La continuité comme principe fondateur", text: "Là où d’autres enveloppes s’éteignent, le contrat de capitalisation perdure. Au décès, il s’intègre à l’actif successoral sans perdre son historique. Son antériorité fiscale est conservée, permettant aux héritiers de bénéficier pleinement des conditions acquises dans le temps. Le capital reste investi, structuré, prêt à poursuivre sa trajectoire sans discontinuité." },
            { label: "Une transmission maîtrisée de votre vivant", text: "Le contrat de capitalisation permet d’anticiper, d’organiser, de transmettre avec précision. Il peut être donné, en pleine propriété ou en démembrement, offrant la possibilité de transférer un actif déjà structuré, tout en en conservant, si souhaité, le contrôle ou les revenus. Cette mécanique confère une finesse particulière aux stratégies de transmission, en conciliant anticipation patrimoniale et optimisation fiscale." },
            { label: "Un instrument au service des structures patrimoniales", text: "Utilisé par des personnes morales, holdings, sociétés civiles, structures familiales, il devient un outil de gestion de trésorerie à part entière. Sa souplesse permet une allocation évolutive, un accès à des classes d’actifs diversifiées, et une gestion dynamique des excédents dans une logique de valorisation à long terme." }
        ],
        vision: "La vision HEMERE CAPITAL : Nous considérons le contrat de capitalisation comme un instrument de continuité et de précision. Chaque structuration s’inscrit dans une réflexion globale : Préserver, Organiser et Transmettre.",
        compliance: "Les performances passées ne présagent pas des performances futures et peuvent être instables dans le temps.",
        ctaText: "Simuler une transmission",
        images: {
            hero: "/a-vieportrait.jpg",
            context: "/a-vie-paysage.jpg"
        }
    },
    "plan-epargne-retraite": {
        title: "Le Plan Épargne Retraite (PER) : Structurer aujourd’hui. Préserver demain",
        intro: "Unifié par la loi PACTE, le PER s’impose comme le pilier central de la préparation des revenus futurs. Chez HEMERE CAPITAL, nous le concevons comme un outil d’optimisation globale, à la croisée de la fiscalité, de l’investissement et de la sérénité financière à long terme.",
        points: [
            { label: "Un levier fiscal structurant", text: "Le PER permet d’inscrire chaque effort d’épargne dans une logique d’optimisation immédiate. Les versements réalisés sont déductibles du revenu imposable, dans les limites en vigueur. Ce mécanisme en fait un levier particulièrement pertinent pour les contribuables fortement fiscalisés, en transformant une charge fiscale en capital investi. La fiscalité devient ainsi un paramètre actif de la stratégie patrimoniale." },
            { label: "Une liberté de sortie maîtrisée", text: "À l’échéance, le PER offre une souplesse essentielle. Le capital constitué peut être perçu : en une ou plusieurs fois, sous forme de rente viagère, ou selon une combinaison des deux. Cette liberté permet d’adapter précisément les flux de revenus aux besoins réels, dans une logique d’équilibre entre sécurité et flexibilité." },
            { label: "Une flexibilité maîtrisée de vos projets", text: "Bien que conçu pour le long terme, le PER prévoit des cas de déblocage partiel ou total anticipé strictement encadrés par la loi. Financer l’acquisition de votre résidence principale. Cette souplesse préserve la vocation retraite du contrat tout en répondant aux imprévus et aux projets structurants de votre vie." }
        ],
        focus: {
            title: "Focus : Dirigeants et Travailleurs Non-Salariés (TNS)",
            text: "Pour les indépendants et chefs d’entreprise, le PER devient un véritable levier de pilotage patrimonial. Il permet de :\nValoriser la trésorerie professionnelle en constituant une retraite complémentaire robuste\nBénéficier de plafonds de déduction fiscale significativement plus élevés que pour les salariés\nArbitrer intelligemment entre rémunération actuelle, optimisation de l’IS/IR et sécurité financière future\nUn outil d’ingénierie qui transforme la contrainte fiscale en capital pérenne."
        },
        ctaText: "Simuler mes plafonds de déduction",
        images: {
            hero: "/a-vieportrait.jpg",
            context: "/a-vie-paysage.jpg"
        }
    },
    "prevoyance": {
        title: "Prévoyance : Anticiper l’imprévisible. Protéger l’essentiel",
        intro: "Contrairement à la mutuelle qui rembourse les frais de santé, la prévoyance préserve votre pouvoir d’achat et sécurise votre foyer face aux aléas majeurs : maladie longue, invalidité ou décès. Chez HEMERE CAPITAL, nous la concevons non pas comme un produit standard, mais comme un bouclier financier sur mesure, intégré à votre architecture patrimoniale globale.",
        points: [
            { label: "Un mécanisme clair, une protection ciblée", text: "En contrepartie d’une cotisation maîtrisée, le contrat garante le versement d’un capital ou d’une rente dès la survenance des risques définis. L’objectif : compenser la perte de revenus, couvrir les charges fixes et assurer la continuité financière de votre activité ou de votre foyer, sans rupture brutale." },
            { label: "Une architecture flexible, calibrée sur votre réalité", text: "Chaque situation est unique. Les garanties sont modulables selon :\nVotre âge et votre état de santé\nVotre profession et votre statut (salarié, TNS, dirigeant)\nVotre situation familiale et vos obligations financières\nVotre exposition aux risques et votre patrimoine existant\nNous sélectionnons les solutions les plus efficientes, en arbitrant finement entre niveau de couverture, durée d’engagement et coût global." }
        ],
        focus: {
            title: "Focus : Indispensable pour les indépendants et dirigeants",
            text: "Pour les Travailleurs Non-Salariés (TNS), la prévoyance n’est pas une option, c’est une nécessité structurelle. Sans protection sociale équivalente au salariat, une interruption d’activité impacte directement votre revenu et la trésorerie de votre entreprise. Un contrat bien dimensionné sécurise votre activité, protège vos proches et préserve votre outil de travail."
        },
        quote: "Équipe Conseil HEMERE CAPITAL : « La prévoyance ne se choisit pas sur catalogue. Elle se construit. Nous auditons votre exposition aux risques, vos obligations professionnelles et votre patrimoine pour calibrer précisément les garanties. L’objectif : une protection optimale, sans surcouverture, avec une parfaite lisibilité contractuelle. »",
        ctaText: "Auditer mes besoins de protection",
        images: {
            hero: "/a-vieportrait.jpg",
            context: "/a-vie-paysage.jpg"
        }
    },
    "mutuelle-sante": {
        title: "Mutuelle santé : Combler les écarts. Sécuriser votre quotidien",
        intro: "La Sécurité Sociale ne couvre qu’une partie de vos frais de santé. La mutuelle (complémentaire santé) vient combler ces écarts et protéger votre pouvoir d’achat face aux aléas médicaux. Chez HEMERE CAPITAL, nous ne la voyons pas comme une simple dépense, mais comme un pilier de protection financière intégré à votre stratégie patrimoniale",
        points: [
            { label: "Une couverture ciblée, sans reste à charge imprévu", text: "Elle prend en charge le ticket modérateur, les forfaits hospitaliers, les dépassements d’honoraires, ainsi que les postes souvent mal remboursés (optique, dentaire, audiologie, médecines douces). L’objectif : éviter que la santé ne devienne une source de fragilité financière, pour vous ou vos proches." },
            { label: "Des garanties modulables, calibrées sur votre réalité", text: "Chaque profil exige une réponse sur mesure. Le niveau de couverture s’ajuste selon :\nVotre âge et votre état de santé\nVos besoins spécifiques (soins courants, hospitalisation, spécialistes)\nVotre situation familiale et professionnelle\nVotre budget et votre stratégie patrimoniale globale\nNous arbitrons entre couverture optimale et maîtrise des primes, pour un contrat efficient et sans surcoût inutile." }
        ],
        focus: {
            title: "Focus : TNS, Dirigeants & Familles",
            text: "Pour les indépendants et chefs d’entreprise, la mutuelle est un poste structurant. Elle protège votre capacité à travailler, sécurise la trésorerie personnelle et professionnelle, et peut s’inscrire dans une démarche de protection sociale optimisée (contrats responsables, dispositifs collectifs). Pour les familles, elle garantit un accès aux soins sans compromis sur la qualité ni sur l’accent budgétaire."
        },
        quote: "Équipe Conseil HEMERE CAPITAL : « Une mutuelle ne se choisit pas au hasard. Elle s’adapte à votre rythme de vie, à vos besoins réels et à votre équilibre financier. Nous analysons vos remboursements passés, vos anticipations futures et votre tolérance au risque pour construire une couverture précise, transparente et parfaitement alignée avec votre patrimoine. »",
        images: {
            hero: "/a-vieportrait.jpg",
            context: "/a-vie-paysage.jpg"
        }
    },
    "cto-pea": {
        title: "Compte-titres ordinaire & PEA : Liberté d’allocation & optimisation fiscale",
        intro: "Le CTO et les plans d’épargne en actions (PEA classique, PME-ETI, Jeunes) constituent les socles de l’investissement en marchés financiers. Leur complémentarité permet d’allier liberté stratégique, avantage fiscal et exposition ciblée. Chez HEMERE CAPITAL, nous les articulons selon votre horizon, votre profil de risque et votre architecture patrimoniale globale.",
        points: [
            { label: "Compte-Titres Ordinaire (CTO) : Universalité & liberté stratégique", text: "Sans restriction géographique, sectorielle ou de durée, le CTO offre un accès complet aux marchés financiers. Il permet de détenir et d’arbitrer librement entre actions, obligations, OPCVM, ETF, produits structurés ou titres de créance. Idéal pour les investisseurs exigeants, il s’adapte à toutes les stratégies : core-satellite, rendement, croissance, diversification internationale ou couverture de risque." },
            { label: "PEA & PEA PME-ETI : Fiscalité optimisée & ancrage européen", text: "PEA classique : Orienté vers les grandes capitalisations européennes, il bénéficie d’un régime fiscal privilégié. Après 5 ans de détention, les plus-values et dividendes sont exonérés d’impôt sur le revue (hors prélèvements sociaux).\nPEA PME-ETI : Complémentaire au PEA standard, il oriente l’épargne vers le tissu économique français et européen (PME, ETI, fonds dédiés). Son fonctionnement et ses avantages fiscaux sont identiques.\nSouplesse renforcée : Les retraits partiels n’entraînent plus la clôture du plan après 5 ans, préservant ainsi l’antériorité fiscale et la continuité de votre stratégie." },
            { label: "PEA Jeunes : Anticipation & transmission intergénérationnelle", text: "Ouvert aux 18-25 ans et géré sous la responsabilité du représentant légal, le PEA Jeunes permet d’initier une exposition actions précoce avec les mêmes avantages fiscaux. C’est un outil structurant pour capitaliser sur l’horizon long, bénéficier de l’effet des intérêts composés et transmettre une culture d’investissement dès le début de la vie active." }
        ],
        quote: "L’expertise HEMERE CAPITAL : « Le choix entre CTO et PEA ne repose pas sur une préférence, mais sur une calibration précise. Nous analysons votre horizon de placement, vos besoins de liquidité, votre tranche marginale d’imposition et vos objectifs de sortie. L’objectif : construire une exposition actions efficiente, fiscalement optimisée et parfaitement alignée avec le reste de votre patrimoine. »",
        images: {
            hero: "/a-vieportrait.jpg",
            context: "/a-vie-paysage.jpg"
        }
    },
    "scpi": {
        title: "SCPI / Pierre-Papier : L’immobilier institutionnel, sans la gestion",
        intro: "Accessibles, diversifiés et pilotés par des professionnels, les SCPI offrent un accès direct à un parc immobilier de qualité. Chez HEMERE CAPITAL, nous les intégrons comme un vecteur de rendement régulier et de stabilisation patrimoniale, loin des contraintes de l’immobilier direct.",
        points: [
            { label: "Un ticket accessible, une exposition premium", text: "Plus besoin d’immobiliser des centaines de milliers d’euros pour acquérir un bien de rendement. La SCPI permet une entrée progressive dans l’immobilier professionnel (bureaux, commerces, logistique, santé, résidences services), avec une mutualisation des risques et une gestion entièrement déléguée. L’investisseur bénéficie d’un actif tangible sans les aléas de la gestion locative, des travaux ou de la vacance individuelle." },
            { label: "Deux univers, des stratégies ciblées", text: "SCPI de rendement : Conçues pour générer un cash-flow récurrent et une valorisation du patrimoine sur le long terme.\nSCPI fiscales : Structurées pour réduire l’impôt via des dispositifs encadrés, tout en conservant une logique de performance patrimoniale.\nAu-delà du statut, c’est la stratégie sectorielle et géographique qui détermine la résilience du support : exposition nationale ou internationale, focus sur la logistique, la santé, le commerce de proximité ou l’immobilier tertiaire." },
            { label: "Pilotage actif & revenus réguliers", text: "La société de gestion sélectionne, acquiert, rénove, loue et arbitre les actifs selon une politique d’investissement transparente. En contrepartie, l’associé perçoit des distributions (généralement versées trimestriellement ou annuellement) et peut bénéficier d’une plus-value à la revente des parts, selon la dynamique du parc et les conditions de marché." }
        ],
        quote: "L’expertise HEMERE CAPITAL « Une SCPI ne se choisit pas sur la base d’un rendement affiché, mais sur la qualité de son parc, la solidité de ses baux, le track-record de son gestionnaire et sa cohérence avec votre allocation globale. Nous auditons la vacance, la qualité des locataires, la politique d’arbitrage et les frais de gestion pour identifier les supports les plus résilients. L’immobilier papier doit servir votre patrimoine, pas le surcharger. »",
        images: {
            hero: "/a-vieportrait.jpg",
            context: "/a-vie-paysage.jpg"
        }
    },
    "capital-investissement": {
        title: "Capital-Investissement & Private Equity : Financer l’innovation, Capturer la valeur.",
        intro: "Au-delà des marchés cotés, le capital-investissement offre un accès privilégié à l’économie réelle et aux entreprises en croissance. Chez HEMERE CAPITAL, nous l’intégrons comme un levier de diversification stratégique, de performance à long terme et d’optimisation fiscale, réservé aux investisseurs avisés et prêts à accompagner des projets dans la durée.",
        points: [
            { label: "Un accès structuré à l’économie non cotée", text: "Le private equity consiste à prendre des participations dans des entreprises non listées : start-ups à fort potentiel, PME en phase de développement, ou sociétés en transmission. Ces investissements interviennent généralement à des étapes clés (amorçage, croissance, LBO, cession). Ils peuvent être logés dans les enveloppes classiques de votre patrimoine (CTO, PEA, PEA PME-ETI, et parfois Assurance-Vie), permettant une fiscalisation sur mesure et une intégration harmonieuse à votre allocation globale." },
            { label: "Trois véhicules, trois stratégies complémentaires", text: "FCPR (Fonds Communs de Placement à Risques) : Ciblent des entreprises à fort potentiel de croissance, souvent technologiques ou innovantes. Horizon long, rendement élevé, risque maîtrisé par la diversification du fonds et l’expertise du gérant.\nFCPI (Fonds Communs de Placement dans l’Innovation) : Dédiés aux PME innovantes, ils combinent recherche de performance et avantages fiscaux significatifs (réduction d’impôt sur le revenu ou IFI, sous conditions de détention).\nFIP (Fonds d’Investissement de Proximité) : Orientés vers le tissu économique régional, ils soutiennent les PME locales tout en offrant une fiscalité attractive. Un engagement concret dans l’économie réelle et les territoires." },
            { label: "Horizon long, liquidité maîtrisée, diversification réelle", text: "Ces fonds exigent un engagement de 5 à 10 ans, en contrepartie d’un potentiel de valorisation supérieur aux marchés publics et d’une décorrélation partielle des cycles boursiers. Ils s’inscrivent naturellement dans une allocation patrimoniale équilibrée, en complément des actifs liquides et immobiliers, et constituent un outil puissant de transmission et de construction de patrimoine intergénérationnel." }
        ],
        quote: "L’expertise HEMERE CAPITAL : « Le capital-investissement n’est pas un produit, c’est un partenariat avec l’économie réelle. Chez HEMERE CAPITAL, nous sélectionnons les fonds sur la base du track-record des sociétés de gestion, de la qualité du pipeline, de la politique de valorisation et de la transparence des frais. L’objectif : accéder à la prime d’illiquidité avec discernement, en alignant chaque souscription sur votre horizon, votre appétence au risque et votre stratégie fiscale. »",
        images: {
            hero: "/a-vieportrait.jpg",
            context: "/a-vie-paysage.jpg"
        }
    },
    "bois-forets-vignobles": {
        title: "Bois, Forêts & Vignobles : L'actif réel, patient et résilient",
        intro: "Décorrélé des marchés financiers, l'investissement forestier et viticole allie patrimoine tangible, sérénité et transmission optimisée. Chez HEMERE CAPITAL, nous l'intégrons comme un vecteur de diversification stratégique, de stabilité patrimoniale et d'engagement environnemental.",
        points: [
            { label: "Un actif réel, décorrelé et peu volatil", text: "Les Groupements Forestiers (GFI) et Viticoles permettent d'investir directement dans la forêt française et européenne ou dans le vignoble d'exception (Champagne, Bordeaux, Bourgogne). Cet actif tangible offre :\nUne décorrélation totale avec les marchés financiers et immobiliers classiques\nUne volatilité très faible, liée à la croissance biologique du capital naturel\nUne valorisation progressive, portée par la demande en bois durable et la rareté des terroirs d'exception" },
            { label: "Transmission & fiscalité : un levier patrimonial puissant", text: "Au-delà de la performance, cet investissement s'inscrit dans une logique intergénérationnelle :\nRéduction d'impôt sur le revenu (sous conditions de détention et d'exploitation)\nExonération partielle ou totale d'IFI (Impôt sur la Fortune Immobilière)\nRéduction significative des droits de mutation lors de donations ou successions\nUn outil structurant pour pérenniser votre patrimoine tout en soutenant une économie verte et locale." },
            { label: "Gestion professionnelle & impact durable", text: "La gestion technique est entièrement déléguée à des experts agréés. Vous bénéficiez ainsi d'un actif productif sans contrainte opérationnelle, tout en contribuant à la préservation des écosystèmes, à la filière bois et au patrimoine viticole français." }
        ],
        quote: "L’expertise HEMERE CAPITAL : « Investir dans la forêt ou le vignoble, c'est accepter le temps long pour capturer une valeur rare et résiliente. Chez HEMERE CAPITAL, nous sélectionnons les groupements sur la qualité de leur gestionnaire, la localisation des parcelles, la stratégie sylvicole ou viticole, et la transparence fiscale. L'objectif : intégrer un actif réel, décorrelé et transmissible, parfaitement aligné avec votre architecture patrimoniale globale. »",
        images: {
            hero: "/a-vieportrait.jpg",
            context: "/a-vie-paysage.jpg"
        }
    },
    "club-deals": {
        title: "Club Deals : Opportunités ciblées & rendement accéléré",
        intro: "Les Club Deals offrent un accès privilégié à des opérations immobilières ou d’actifs réels sélectionnées, structurées et pilotées en amont. Chez HEMERE CAPITAL, nous les intégrons comme un levier tactique de rendement identifié, de diversification ciblée et de valorisation patrimoniale, réservé aux investisseurs avertis recherchant des opportunités à horizon défini.",
        points: [
            { label: "Une structure collaborative, un accès premium", text: "Le Club Deal repose sur la mise en commun de capitaux via une société dédiée, pilotée par une société de gestion ou un promoteur identifié. Cette mécanique permet :\nD’accéder à des actifs de qualité ou à des opérations d’envergure inaccessibles individuellement\nD’intégrer, si pertinent, un effet de levier maîtrisé pour amplifier le rendement\nDe cibler explicitement la génération de cash-flow, la plus-value à la revente, ou les deux" },
            { label: "Transparence, risque isolé & sortie identifiée", text: "Contrairement aux fonds ouverts, le Club Deal se caractérise par sa visibilité totale en amont :\nNombre d’investisseurs limité, cercle restreint et identifié\nActifs connus, business plans validés et calendrier d’exécution précis\nRendement cible communiqué dès l’origine, risques circonscrits et scénarios de sortie clairs\nLa sélection repose sur trois marqueurs : qualité intrinsèque de l’actif, localisation stratégique, et track-record du sponsor." },
            { label: "Intégration patrimoniale & calibration sur mesure", text: "Le Club Deal n’est pas un placement de cœur, mais un satellite tactique. Son intégration exige une structuration rigoureuse :\nChoix du véhicule de détention (nom propre, SCI familiale, CTO, Assurance-Vie, etc.)\nOptimisation fiscale adaptée à votre tranche d’imposition et à votre exposition IFI\nCalibration du ticket d’entrée en cohérence avec votre liquidité globale et votre appétence au risque" }
        ],
        quote: "L’expertise HEMERE CAPITAL : « Un Club Deal ne se juge pas sur sa promesse de rendement, mais sur la solidité du promoteur, la réalité du business plan et la clarté de la sortie. Chez HEMERE CAPITAL, nous auditions chaque opération : qualité des actifs, étude de marché, structuration juridique et fiscale, et adéquation avec votre profil. L’objectif : saisir des opportunités ciblées avec discipline, sans exposer votre patrimoine à des risques non maîtrisés. »",
        images: {
            hero: "/a-vieportrait.jpg",
            context: "/a-vie-paysage.jpg"
        }
    },
    "loi-girardin": {
        title: "Loi Girardin : Défiscalisation responsable & impact ultramarin",
        intro: "La loi Girardin permet de réduire son impôt sur le revenu tout en finançant le développement économique des Outre-mer. Chez HEMERE CAPITAL, nous l’intégrons comme un outil d’optimisation fiscale éthique, simple à mettre en œuvre et calibré sur votre stratégie patrimoniale annuelle.",
        points: [
            { label: "Un mécanisme clair, un impact territorial concret", text: "En devenant associé d’une société de portage agréée, vous financez des projets locaux à forte valeur ajoutée. En contrepartie, vous bénéficiez d’une réduction d’impôt sur le revenu pouvant atteindre jusqu’à 120 % du montant investi (sous réserve de l’agrément préfectoral). Les fonds servent à compenser les surcoûts structurels liés à l’insularité, créant un cercle vertueux entre optimisation personnelle et développement territorial durable." },
            { label: "Deux dispositifs, une même logique vertueuse", text: "Girardin Industriel : Investissement dans des équipements productifs, énergies renouvelables, infrastructures logistiques ou transition écologique locale.\nGirardin Logement Social : Financement de programmes de logements sociaux ou intermédiaires, contribuant directement à l’offre habitat des territoires ultramarins." },
            { label: "Flexibilité & calibration fiscale annuelle", text: "Contrairement à de nombreux dispositifs de défiscalisation, la loi Girardin ne nécessite aucun engagement de long terme. Elle peut être renouvelée chaque année, ce qui en fait un levier idéal pour :\nPiloter précisément votre charge fiscale année après année\nConstituer une épargne dédiée à un projet personnel ou professionnel\nAllier optimisation financière et engagement sociétal mesurable" }
        ],
        quote: "L’expertise HEMERE CAPITAL : « La loi Girardin n’est pas une simple niche fiscale. C’est un outil de pilotage budgétaire et d’impact territorial. Chez HEMERE CAPITAL, nous calibrons le montant, le timing et le dispositif (Industriel ou Logement) en fonction de votre impôt prévisionnel, de votre plafond de niches fiscales et de votre appétence pour l’investissement à impact. L’objectif : une réduction d’impôt maîtrisée, conforme et parfaitement intégrée à votre stratégie globale. »",
        images: {
            hero: "/a-vieportrait.jpg",
            context: "/a-vie-paysage.jpg"
        }
    },
    "plan-epargne-entreprise": {
        title: "Plan d'Épargne Entreprise : Épargner avec son employeur, construire son avenir",
        intro: "Le PEE est un dispositif d'épargne collectif qui permet aux salariés et dirigeants de TPE/PME de constituer un portefeuille de valeurs mobilières, bénéficiant souvent d'un abondement employeur. Chez HEMERE CAPITAL, nous accompagnons aussi bien les bénéficiaires que les entreprises dans l'optimisation de ce levier patrimonial et social.",
        points: [
            { label: "Un mécanisme gagnant-gagnant", text: "Le PEE permet de bâtir une épargne salariale via plusieurs sources de versements :\nVersements volontaires du salarié\nRéinvestissement de l'intéressement, de la participation ou des jours du Compte Épargne Temps (CET)\nAbondement de l'employeur contribuant complémentaire qui vient majorer vos versements, dans la limite légale (jusqu'à 300 % du versement initial, plafonné annuellement)\nCet abondement représente une forme de rémunération différée, souvent sous-utilisée, qu'il convient d'optimiser." },
            { label: "Une allocation pilotée, des supports diversifiés-", text: "Les fonds collectés sont investis selon plusieurs formules, au choix du bénéficiaire :\nSupports sécurisés : fonds monétaires, obligations, fonds garantis\nSupports dynamiques : actions européennes ou internationales, OPCVM, FCPE thématiques\nFonds solidaires ou ISR : pour aligner épargne et valeurs personnelles\nLa gestion peut être libre (arbitrages à l'initiative du salarié) ou profilée (gestion pilotée selon un niveau de risque défini)." },
            { label: "Fiscalité avantageuse & déblocage encadré", text: "À l'entrée : Les versements et l'abondement sont exonérés d'impôt sur le revenu (hors prélèvements sociaux sur les plus-values ultérieures)\nÀ la sortie : Les gains sont exonérés d'IR après 5 ans de détention (hors PS au taux en vigueur)\nDéblocage anticipé : Possible dans des cas précis définis par la loi (mariage/PACS, naissance, achat résidence principale, création d'entreprise, invalidité, surendettement, etc.)\nUn cadre fiscal incitatif, conçu pour encourager l'épargne longue tout en préservant des soupapes de flexibilité." }
        ],
        focus: {
            title: "Focus : Dirigeants & TPE/PME",
            text: "Pour les chefs d'entreprise, la mise en place d'un PEE peut s'inscrire dans une stratégie globale de :\nRémunération optimisée (alternance salaire / avantages en nature / épargne salariale)\nFidélisation des collaborateurs via un avantage social attractif\nTransmission patrimoniale en intégrant les droits acquis dans une architecture successorale réfléchie"
        },
        quote: "L’expertise HEMERE CAPITAL : « Le PEE n'est pas qu'un outil RH. C'est un levier patrimonial à part entière, pour le salarié comme pour le dirigeant. Chez HEMERE CAPITAL, nous analysons votre situation pour calibrer vos versements, sélectionner les supports les plus pertinents et intégrer vos droits acquis dans votre stratégie globale. Pour les entreprises, nous accompagnons la conception et la communication du dispositif pour maximiser son impact social et fiscal. »",
        images: {
            hero: "/a-vieportrait.jpg",
            context: "/a-vie-paysage.jpg"
        }
    },
    "investissements-immobiliers": {
        title: "Investissements immobiliers : Générer des revenus. Construire du patrimoine",
        intro: "Acquérir un bien pour le louer, c'est transformer l'immobilier en levier de revenus complémentaires et de valorisation patrimoniale. Chez HEMERE CAPITAL, nous vous accompagnons dans chaque étape : du choix du bien à la stratégie de location, en passant par l'optimisation fiscale et juridique",
        points: [
            { label: "Loi Pinel & Pinel + : Défiscalisation ciblée & immobilier durable", text: "Levier incontournable de l’immobilier locatif, la loi Pinel (et Pinel +) vous permet de réduire activement votre impôt sur le revenu sur 6, 9 ou 12 ans, tout en développant des actifs immobiliers performants dans les zones à forte demande.\n\nPourquoi intégrer le Pinel à votre stratégie ?\nDéfiscalisation encadrée : Une réduction d'impôt proportionnelle à votre investissement (double plafond : 300 000 €/an et prix/m²).\nValorisation d'actifs : Des biens neufs et éco-performants, adaptés aux exigences environnementales actuelles.\nRevenus complémentaires : Préparation de votre retraite ou protection de vos proches grâce à des loyers sécurisés." },
            { label: "Monument Historique & Fiscalité : Valorisez votre patrimoine avec la Loi Malraux", text: "Créé pour préserver les joyaux architecturaux français, le dispositif Malraux vous permet d'acquérir un immobilier d'exception en centre-ville historique, tout en bénéficiant d'une réduction d'impôt majeure, totalement exclue du plafonnement des niches fiscales.\n\nLes leviers de performance du dispositif Malraux\nDéfiscalisation puissante : Une réduction d’impôt de 22% ou 30% calculée sur le montant des travaux de restauration (dans la limite de 400 000 € sur 4 ans).\nEmplacement d'élite : Des opérations situées exclusivement au cœur des Sites Patrimoniaux Remarquables (SPR), garantissant une forte valeur patrimoniale.\nHors niches fiscales : Un outil de défiscalisation idéal pour les contribuables fortement imposés, sans impact sur le plafond des 10 000 €.\n\nLes exigences d’un investissement d'exception\nEn contrepartie de cet avantage fiscal hors norme, le dispositif impose une rigueur d'exécution totale :\nRestauration complète : Les travaux de rénovation doivent être supervisés par un Architecte des Bâtiments de France (ABF).\nEngagement de location : Le bien doit être loué nu, en résidence principale, pendant une durée minimale de 9 ans (hors cercle familial), dans les 12 mois suivant l'achèvement des travaux." }
        ],
        images: {
            hero: "/a-vieportrait.jpg",
            context: "/a-vie-paysage.jpg"
        }
    }
};

export default function SolutionDetailPage() {
    const { slug } = useParams();
    const router = useRouter();

    const data = solutionsData[slug as string];

    // Sécurité si l'URL saisie est fausse
    if (!data) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-white text-brand-blue-deep p-4">
                <p className="text-lg font-light mb-4">Solution introuvable.</p>
                <Button onClick={() => router.push("/solutions")} className="bg-brand-blue-deep text-white">
                    Retour aux solutions
                </Button>
            </div>
        );
    }

    return (
        <PageTransition>
            <Navbar />
            <main className="min-h-screen bg-slate-50 text-brand-blue-deep pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden selection:bg-brand-yellow/30">
                <div className="max-w-6xl mx-auto px-4 md:px-8">

                    {/* Bouton de retour à la grille */}
                    <FadeIn direction="up" delay={0.1}>
                        <button
                            onClick={() => router.push("/solutions")}
                            className="group flex items-center gap-2.5 text-xs font-semibold uppercase tracking-widest text-brand-blue-deep/50 hover:text-brand-blue-deep transition-colors mb-12 focus:outline-none"
                        >
                            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                            Retour aux solutions
                        </button>
                    </FadeIn>

                    {/* SECTION HERO EN SPLIT-SCREEN ASYMÉTRIQUE */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-24">

                        {/* Colonne Gauche : Titre et introduction dédiée */}
                        <div className="space-y-6 lg:col-span-7">
                            <FadeIn direction="up" delay={0.2}>
                                <span className="inline-flex text-[10px] font-bold tracking-widest text-brand-blue-deep uppercase bg-brand-yellow px-3 py-1.5 rounded">
                                    Expertise Patrimoniale
                                </span>
                            </FadeIn>

                            <FadeIn direction="up" delay={0.3}>
                                <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-brand-blue-deep leading-[1.1]">
                                    {data.title}
                                </h1>
                            </FadeIn>

                            <FadeIn direction="up" delay={0.4}>
                                <p className="text-base sm:text-lg text-brand-blue-deep/80 font-light leading-relaxed border-l-2 border-brand-yellow pl-5 mt-4">
                                    {data.intro}
                                </p>
                            </FadeIn>
                        </div>

                        {/* Colonne Droite : Image Principale (Hero) avec Effet de Révélation et Masque géométrique */}
                        {data.images?.hero && (
                            <div className="lg:col-span-5 w-full relative group">
                                <FadeIn direction="left" delay={0.4} className="relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-[3/4] w-full rounded-2xl overflow-hidden shadow-2xl bg-brand-blue-deep/10">
                                    {/* Overlay subtil de marque */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-brand-blue-deep/30 via-transparent to-transparent z-10 opacity-60 mix-blend-multiply" />

                                    {/* Effet Ken Burns d'animation continue sur l'image */}
                                    <Image
                                        src={data.images.hero}
                                        alt={data.title}
                                        fill
                                        priority
                                        sizes="(max-w: 1024px) 100vw, 40vw"
                                        className="object-cover object-center transition-transform duration-[4000ms] ease-out group-hover:scale-105"
                                    />

                                    {/* Ligne graphique Premium flottante en Arrière-plan */}
                                    <div className="absolute -bottom-4 -right-4 w-24 h-24 border-r-2 border-b-2 border-brand-yellow/30 rounded-br-2xl pointer-events-none group-hover:translate-x-1 group-hover:translate-y-1 transition-transform duration-500" />
                                </FadeIn>
                            </div>
                        )}
                    </div>

                    {/* CONTENU CENTRAL (Les points cardinaux de l'offre) */}
                    <div className="max-w-4xl mr-auto lg:pr-24">
                        <div className="space-y-12 mb-24 relative before:absolute before:left-0 before:top-2 before:bottom-2 before:w-[1px] before:bg-brand-blue-deep/10 pl-6 sm:pl-8">
                            {data.points.map((pt: any, idx: number) => (
                                <FadeIn key={idx} direction="up" delay={0.2 + idx * 0.08} className="space-y-3 relative group">
                                    {/* Puce active stylisée au survol */}
                                    <span className="absolute -left-[31px] sm:-left-[39px] top-2 w-3 h-3 bg-white border-2 border-brand-blue-deep rounded-full group-hover:bg-brand-yellow group-hover:border-brand-yellow transition-colors duration-300 shrink-0" />

                                    <h2 className="text-lg sm:text-xl font-bold tracking-tight text-brand-blue-deep group-hover:text-brand-blue-deep/90 transition-colors">
                                        {pt.label}
                                    </h2>
                                    <p className="text-sm sm:text-base text-brand-blue-deep/70 font-light leading-relaxed whitespace-pre-line">
                                        {pt.text}
                                    </p>
                                </FadeIn>
                            ))}
                        </div>
                    </div>

                    {/* SECTION MIDDLE : IMAGE CONTEXTUELLE GRAND ANGLE EN PARALLAX */}
                    {data.images?.context && (
                        <FadeIn direction="up" delay={0.2} className="w-full mb-24">
                            <div className="relative h-[250px] sm:h-[350px] md:h-[450px] w-full rounded-2xl overflow-hidden shadow-xl bg-brand-blue-deep/5 group">
                                <div className="absolute inset-0 bg-brand-blue-deep/10 mix-blend-overlay z-10 pointer-events-none" />
                                <Image
                                    src={data.images.context}
                                    alt="Détail Expertise Hemere Capital"
                                    fill
                                    sizes="100vw"
                                    className="object-cover object-center scale-105 transition-transform duration-[6000ms] ease-out group-hover:scale-100"
                                />
                                {/* Filtre de couleur d'ambiance minimaliste */}
                                <div className="absolute inset-0 bg-gradient-to-r from-brand-blue-deep/40 to-transparent z-10" />
                            </div>
                        </FadeIn>
                    )}

                    {/* BLOCS CONDITIONNELS SPÉCIFIQUES (Focus, Vision, Équipe) */}
                    <div className="max-w-4xl mx-auto space-y-8 mb-20">
                        {data.focus && (
                            <FadeIn direction="up" delay={0.3} className="bg-brand-blue-deep text-white p-8 md:p-10 rounded-2xl text-sm md:text-base font-light shadow-xl relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-yellow/5 rounded-bl-full pointer-events-none" />
                                <strong className="text-brand-yellow block mb-4 font-bold tracking-widest uppercase text-xs">
                                     {data.focus.title || "Dirigeant & TNS"} :
                                </strong>
                                <p className="leading-relaxed text-slate-200 whitespace-pre-line font-light">
                                    {typeof data.focus === 'object' ? data.focus.text : data.focus}
                                </p>
                            </FadeIn>
                        )}

                        {data.vision && (
                            <FadeIn direction="up" delay={0.3} className="bg-white text-brand-blue-deep p-8 md:p-10 rounded-2xl text-sm md:text-base font-light shadow-md border border-brand-blue-deep/5 border-l-4 border-l-brand-yellow relative">
                                <strong className="text-brand-blue-deep block mb-3 font-bold tracking-widest uppercase text-xs">
                                    La Vision HEMERE CAPITAL :
                                </strong>
                                <p className="leading-relaxed text-brand-blue-deep/80 italic">
                                    {data.vision}
                                </p>
                            </FadeIn>
                        )}

                        {data.quote && (
                            <FadeIn direction="up" delay={0.3} className="bg-brand-yellow/5 text-brand-blue-deep p-8 md:p-10 rounded-2xl text-sm md:text-base font-light border border-brand-yellow/20 relative">
                                <strong className="text-brand-blue-deep block mb-3 font-bold tracking-widest uppercase text-xs">
                                    Parole d'Expert :
                                </strong>
                                <p className="leading-relaxed text-brand-blue-deep/90 font-serif italic text-base sm:text-lg">
                                    {data.quote}
                                </p>
                            </FadeIn>
                        )}
                    </div>

                    {/* FOOTER DE PAGE : CTA & MENTIONS LÉGALES OBLIGATOIRES */}
                    <FadeIn direction="up" delay={0.4} className="border-t border-brand-blue-deep/10 pt-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 max-w-5xl mx-auto">
                        <div className="max-w-md">
                            {data.compliance && (
                                <p className="text-[11px] text-brand-blue-deep/40 italic leading-relaxed">
                                    <span className="font-semibold uppercase tracking-wider not-italic text-[10px] block mb-1 text-brand-blue-deep/60">Avertissement de conformité :</span>
                                    {data.compliance}
                                </p>
                            )}
                        </div>

                        {data.ctaText && (
                            <Link href="/contact" className="w-full md:w-auto shrink-0 group">
                                <Button className="w-full md:w-auto bg-brand-blue-deep text-white hover:bg-brand-blue-deep/90 font-bold tracking-wide px-8 py-6 rounded-xl transition-all shadow-xl hover:shadow-brand-blue-deep/10 flex items-center justify-center gap-3 border border-brand-blue-deep">
                                    {data.ctaText}
                                    <div className="w-7 h-7 rounded-full bg-brand-yellow flex items-center justify-center text-brand-blue-deep group-hover:rotate-45 transition-transform duration-300">
                                        <ArrowUpRight className="w-4 h-4" />
                                    </div>
                                </Button>
                            </Link>
                        )}
                    </FadeIn>

                </div>
            </main>
            <Footer />
        </PageTransition>
    );
}