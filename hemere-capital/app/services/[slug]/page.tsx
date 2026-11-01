"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { FadeIn } from "@/components/motion/FadeIn";
import { ArrowRight, ChevronRight, Home, Shield, PieChart, TrendingUp, Award } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { PageTransition } from "@/components/motion/PageTransition";

// 1. Base de données des services / besoins HEMERE CAPITAL
interface ServiceData {
    title: string;
    subtitle: string;
    introText: string[];
    block1: {
        title: string;
        text: string;
        image: string;
    };
    block2: {
        title: string;
        text: string;
        metrics: { icon: any; label: string; value: string }[];
    };
    block3: {
        title: string;
        text: string;
        image: string;
    };
    solutions: {
        title: string;
        description: string;
        slug: string;
    }[];
}

const servicesContent: Record<string, ServiceData> = {
    "votre-patrimoine": {
        title: "VOTRE PATRIMOINE",
        subtitle: "Développer, valoriser et pérenniser vos actifs",
        introText: [
            "Le patrimoine est le fruit d’un travail rigoureux et d’une vision à long terme. Chez HEMERE CAPITAL, nous concevons des stratégies patrimoniales personnalisées et durables.",
            "Notre accompagnement indépendant vous permet d’arbitrer vos choix d'investissement en toute sérénité."
        ],
        block1: {
            title: "UNE APPROCHE GLOBALE ET SUR-MESURE",
            text: "Nous analysons l'ensemble des composantes de votre patrimoine : placements financiers, actifs immobiliers, ingénierie fiscale et structuration juridique.",
            image: "/besoin.jpg",
        },
        block2: {
            title: "NOTRE INGÉNIERIE À VOTRE SERVICE",
            text: "Grâce à notre indépendance, nous sélectionnons les meilleures opportunités du marché sans aucun conflit d'intérêt.",
            metrics: [
                { icon: Shield, label: "Sécurisation", value: "100%" },
                { icon: PieChart, label: "Diversification", value: "Multi-actifs" },
                { icon: TrendingUp, label: "Performance", value: "Optimisée" },
                { icon: Award, label: "Expertise", value: "Dédiée" },
            ],
        },
        block3: {
            title: "ANTICIPER POUR MIEUX TRANSMETTRE",
            text: "Construire un patrimoine solide s'accompagne d'une vision prospective pour préserver vos intérêts et ceux de vos proches sur plusieurs générations.",
            image: "/hero.jpg",
        },
        solutions: [
            { title: "Placements Financiers", description: "Solutions de gestion sous mandat, assurance-vie et comptes-titres.", slug: "placements-financiers" },
            { title: "Placements Immobiliers", description: "SCPI, immobilier locatif et stratégies de pierre-papier.", slug: "placements-immobiliers" },
        ],
    },

    "votre-fiscalite": {
        title: "VOTRE FISCALITÉ",
        subtitle: "Maîtriser et optimiser votre pression fiscale",
        introText: [
            "Une fiscalité non maîtrisée peut impacter fortement le rendement de vos investissements. Nos experts analysent les leviers légaux adaptés à votre profil.",
            "Nous structurons vos revenus et votre patrimoine pour réduire efficacement votre imposition."
        ],
        block1: {
            title: "OPTIMISATION DE L'IMPÔT SUR LE REVENU ET DE L'IFI",
            text: "Nous mettons en place des stratégies de défiscalisation performantes en parfaite conformité avec la réglementation en vigueur.",
            image: "/hero.jpg",
        },
        block2: {
            title: "STRUCTURATION FISCALE ET PATRIMONIALE",
            text: "Mise en place de sociétés civiles, holding patrimoniale et dispositifs de démembrement de propriété.",
            metrics: [
                { icon: Shield, label: "Conformité", value: "Rigoureuse" },
                { icon: PieChart, label: "Économies", value: "Ciblées" },
                { icon: TrendingUp, label: "Efficience", value: "Maximale" },
                { icon: Award, label: "Conseil", value: "Sur-mesure" },
            ],
        },
        block3: {
            title: "UN SUIVI DANS LA DURÉE",
            text: "Les règles fiscales évoluent régulièrement. Nous ajustons votre stratégie pour préserver vos gains d'année en année.",
            image: "/besoin.jpg",
        },
        solutions: [
            { title: "Ingénierie Fiscale", description: "Optimisation de l'IR, de l'IFI et structuration d'actifs.", slug: "ingenierie-fiscale" },
            { title: "Holdings & SCI", description: "Vehicules juridiques d'optimisation et de transmission.", slug: "holdings-sci" },
        ],
    },

    "revenus-complementaires": {
        title: "REVENUS COMPLÉMENTAIRES",
        subtitle: "Générer des rentes immédiates ou futures",
        introText: [
            "Maintenir son niveau de vie ou préparer des projets de vie nécessite d'organiser son capital pour créer des flux de revenus réguliers.",
            "Nous sélectionnons des actifs distribuants adaptés à vos objectifs d'échéance."
        ],
        block1: {
            title: "SELECTION D'ACTIFS À HAUT RENDEMENT",
            text: "Diversification à travers des véhicules immobiliers (SCPI), des produits structurés à revenus périodiques et du private equity.",
            image: "/besoin.jpg",
        },
        block2: {
            title: "PILOTAGE ETS DÉCAISSEMENT PROGRAMMÉ",
            text: "Organisation des retraits et de la distribution de dividendes pour limiter le frottement fiscal.",
            metrics: [
                { icon: Shield, label: "Régularité", value: "Garantie" },
                { icon: PieChart, label: "Rendement", value: "Cible" },
                { icon: TrendingUp, label: "Flexibilité", value: "Totale" },
                { icon: Award, label: "Pilotage", value: "Actif" },
            ],
        },
        block3: {
            title: "SÉCURITÉ DU CAPITAL ET LIQUIDITÉ",
            text: "Équilibrer les poches de liquidité et les investissements de rendement pour faire face aux imprévus.",
            image: "/hero.jpg",
        },
        solutions: [
            { title: "SCPI de Rendement", description: "Immobilier tertiaire générant des loyers trimestriels.", slug: "scpi-rendement" },
            { title: "Produits Structurés", description: "Coupons périodiques distribués sous conditions de marché.", slug: "produits-structures" },
        ],
    },

    "votre-famille": {
        title: "VOTRE FAMILLE",
        subtitle: "Protéger vos proches et anticiper les aléas",
        introText: [
            "La protection de la famille est le pilier d'une gestion patrimoniale réussie. Nous mettons en place les protections juridiques et financières indispensables.",
            "Garantissez l'avenir et le maintien du cadre de vie de vos proches en toutes circonstances."
        ],
        block1: {
            title: "PRÉVOYANCE ET PROTECTION DES PROCHES",
            text: "Anticipez les risques de la vie grâce à des solutions de prévoyance adaptées aux dirigeants et particuliers.",
            image: "/hero.jpg",
        },
        block2: {
            title: "CADRE JURIDIQUE ET MATRIMONIAL",
            text: "Aménagement des régimes matrimoniaux, donations entre époux et clauses bénéficiaires sur-mesure.",
            metrics: [
                { icon: Shield, label: "Sérénité", value: "Totale" },
                { icon: PieChart, label: "Protection", value: "Globale" },
                { icon: TrendingUp, label: "Anticipation", value: "Clé" },
                { icon: Award, label: "Sur-mesure", value: "100%" },
            ],
        },
        block3: {
            title: "ACCOMPAGNEMENT INTERGÉNÉRATIONNEL",
            text: "Création de structures de protection pour les ayants droit et les majeurs vulnérables.",
            image: "/besoin.jpg",
        },
        solutions: [
            { title: "Assurance-Vie & Prévoyance", description: "Transmettre hors succession et protéger sa famille.", slug: "assurance-vie-prevoyance" },
            { title: "Conseil Juridique Matrimonial", description: "Adaptation du contrat de mariage et protection successorale.", slug: "conseil-matrimonial" },
        ],
    },

    "votre-retraite": {
        title: "VOTRE RETRAITE",
        subtitle: "Préparer l'avenir et maintenir votre niveau de vie",
        introText: [
            "La baisse des pensions de retraite obligatoires impose une préparation anticipée de vos revenus futurs.",
            "Nous vous aidons à constituer un capital dédié de manière progressive et optimisée."
        ],
        block1: {
            title: "BILAN ET PROJECTION RETRAITE",
            text: "Analyse complète de vos droits futurs et estimation de votre besoin de financement complémentaire.",
            image: "/besoin.jpg",
        },
        block2: {
            title: "DISPOSITIFS D'ÉPARGNE RETRAITE (PER)",
            text: "Exploitation maximale de la déductibilité fiscale offerte par le Plan d'Épargne Retraite (PER).",
            metrics: [
                { icon: Shield, label: "Déductibilité", value: "Optimale" },
                { icon: PieChart, label: "Capitalisation", value: "Long terme" },
                { icon: TrendingUp, label: "Performance", value: "Ciblée" },
                { icon: Award, label: "Bilan", value: "Offert" },
            ],
        },
        block3: {
            title: "STRATÉGIE DE SORTIE (RENTE OU CAPITAL)",
            text: "Préparation des modalités de déblocage au moment du départ à la retraite.",
            image: "/hero.jpg",
        },
        solutions: [
            { title: "Plan d'Épargne Retraite (PER)", description: "Solution d'épargne individuelle et collective déductible.", slug: "per" },
            { title: "Immobilier Locatif", description: "Constituer un patrimoine immobilier auto-financé.", slug: "immobilier-locatif" },
        ],
    },

    "vos-projets": {
        title: "VOS PROJETS",
        subtitle: "Financer vos ambitions grâce au levier du crédit",
        introText: [
            "Qu'il s'agisse d'une acquisition immobilière, d'un investissement professionnel ou d'un refinancement, le crédit est un outil de développement majeur.",
            "Nous négocions et structurons vos financements auprès de nos partenaires bancaires."
        ],
        block1: {
            title: "INGÉNIERIE ET MONTAGE DE CRÉDIT",
            text: "Optimisation de l'effet de levier et structuration des garanties adaptées à vos actifs.",
            image: "/hero.jpg",
        },
        block2: {
            title: "FINANCEMENT PATRIMONIAL ET CORPORATE",
            text: "Lombard, prêt in-fine, crédit bail et refinancement de comptes courants d'associés.",
            metrics: [
                { icon: Shield, label: "Taux", value: "Négociés" },
                { icon: PieChart, label: "Montage", value: "Optimisé" },
                { icon: TrendingUp, label: "Levier", value: "Maximal" },
                { icon: Award, label: "Partenaires", value: "Bancaires" },
            ],
        },
        block3: {
            title: "RÉSTRUCTURATION ET REFINANCEMENT",
            text: "Réorganisez vos créances pour optimiser votre trésorerie et vos capacités d'emprunt.",
            image: "/besoin.jpg",
        },
        solutions: [
            { title: "Crédit Patrimonial & Lombard", description: "Financer vos projets en adossant vos avoirs financiers.", slug: "credit-lombard" },
            { title: "Financement Immobilier", description: "Accompagnement dans la négociation de prêt bancaire.", slug: "financement-immobilier" },
        ],
    },

    "transmission": {
        title: "TRANSMISSION",
        subtitle: "Transmettre durablement à ceux qui comptent",
        introText: [
            "Organiser la transmission de son patrimoine professionnel ou personnel permet d'éviter les conflits et de réduire significativement la fiscalité successorale.",
            "Nous élaborons la stratégie de transmission la plus fluide pour préserver votre héritage."
        ],
        block1: {
            title: "DÉMEMBREMENT ET DONATION ANTICIPÉE",
            text: "Transférez la nue-propriété de vos biens de votre vivant en conservant l'usufruit et les revenus.",
            image: "/besoin.jpg",
        },
        block2: {
            title: "TRANSMISSION D'ENTREPRISE (PACTE DUTREIL)",
            text: "Accompagnement spécifique des dirigeants d'entreprise pour bénéficier d'abattements fiscaux jusqu'à 75%.",
            metrics: [
                { icon: Shield, label: "Abattement", value: "Jusqu'à 75%" },
                { icon: PieChart, label: "Pacte Dutreil", value: "Maîtrisé" },
                { icon: TrendingUp, label: "Donations", value: "Optimisées" },
                { icon: Award, label: "Pérennité", value: "Assurée" },
            ],
        },
        block3: {
            title: "PROTECTION DES HÉRITIERS ET CLAUSES",
            text: "Rédaction sur-mesure des clauses de bénéficiaires d'assurance-vie et pactes d'associés.",
            image: "/hero.jpg",
        },
        solutions: [
            { title: "Transmission d'Entreprise", description: "Application du Pacte Dutreil et cession d'activité.", slug: "pacte-dutreil" },
            { title: "Donations & Démembrement", description: "Stratégies d'abattement successoral récurrent.", slug: "donations-demembrement" },
        ],
    },
};

export default function ServiceDetailPage() {
    const params = useParams();
    const slug = params?.slug as string;

    const data = servicesContent[slug];

    if (!data) {
        return notFound();
    }

    return (
        <PageTransition>
            <Navbar />
            <main>
                <div className="min-h-screen bg-white text-brand-blue-deep font-sans">

                    {/* 1. HERO BANNER DE LA PAGE DETAIL */}
                    <section className="relative w-full h-[320px] sm:h-[400px] md:h-[450px] flex items-center justify-start overflow-hidden">
                        <Image
                            src="/hero.jpg"
                            alt={data.title}
                            fill
                            priority
                            className="object-cover object-center"
                        />
                        <div
                            className="absolute inset-0 bg-[#313E45]/80 mix-blend-multiply"
                            aria-hidden="true"
                        />
                        <div className="absolute inset-0 bg-black/40" />

                        <div className="container mx-auto px-6 md:px-12 lg:px-20 relative z-10 text-white">
                            <FadeIn direction="up">
                                <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif font-bold tracking-wider uppercase mb-3">
                                    {data.title}
                                </h1>
                                <p className="text-base sm:text-xl text-gray-200 font-light max-w-2xl">
                                    {data.subtitle}
                                </p>
                            </FadeIn>
                        </div>
                    </section>

                    {/* 2. BREADCRUMB */}
                    <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 border-b border-gray-100">
                        <nav className="flex items-center space-x-2 text-xs md:text-sm text-gray-500 font-light">
                            <Link href="/" className="hover:text-brand-blue-deep flex items-center gap-1">
                                <Home className="w-3.5 h-3.5" />
                            </Link>
                            <ChevronRight className="w-3 h-3 text-gray-400" />
                            <Link href="/services" className="hover:text-brand-blue-deep">
                                Vos Objectifs
                            </Link>
                            <ChevronRight className="w-3 h-3 text-gray-400" />
                            <span className="text-brand-blue-deep font-semibold">{data.title}</span>
                        </nav>
                    </div>

                    {/* 3. SECTION INTRODUCTIVE (Mise en page 2 colonnes avec bloc beige à chevauchement) */}
                    <section className="py-12 md:py-20 px-6 md:px-12 max-w-7xl mx-auto">
    <div className="relative flex flex-col lg:flex-row items-center justify-start w-full">

        {/* 1. Bloc texte beige (Gauche) : Passe au PREMIER PLAN (z-20) */}
        <div className="w-full lg:w-[60%] bg-[#E8E2DC]/90 backdrop-blur-md p-8 sm:p-12 md:p-14 z-20 space-y-6 shadow-2xl lg:pr-[10%]">
            <FadeIn direction="up">
                <h2 className="text-xs font-serif font-bold tracking-widest text-brand-blue-deep uppercase">
                    EXPERTISES HEMERE CAPITAL
                </h2>
                <div
                    className="w-12 h-[2px] my-3"
                    style={{ backgroundColor: "var(--brand-yellow, #f1ca73)" }}
                />
                <div className="space-y-4 text-sm sm:text-base text-brand-blue-deep/90 font-light leading-relaxed">
                    {data.introText.map((p: string, idx: number) => (
                        <p key={idx}>{p}</p>
                    ))}
                </div>
            </FadeIn>
        </div>

        {/* 2. Image illustrative (Droite) : Glisse au SECOND PLAN (z-10) */}
        <div className="w-full lg:w-[48%] h-[280px] sm:h-[360px] md:h-[400px] relative z-10 shrink-0 -mt-8 lg:mt-0 lg:-ml-[8%] shadow-xl overflow-hidden">
            <Image
                src={data.block1.image}
                alt={data.block1.title}
                fill
                className="object-cover object-center"
            />
        </div>

    </div>
</section>

                    {/* 4. BLOC 1 : IMAGE À GAUCHE + TEXTE À DROITE */}
                    <section className="py-12 md:py-16 px-6 md:px-12 max-w-7xl mx-auto">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

                            <div className="lg:col-span-5 h-[300px] sm:h-[380px] relative overflow-hidden shadow-lg">
                                <Image
                                    src={data.block1.image}
                                    alt={data.block1.title}
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            <div className="lg:col-span-7 space-y-4">
                                <FadeIn direction="up">
                                    <h3 className="text-xl sm:text-2xl font-serif text-brand-blue-deep font-semibold uppercase">
                                        {data.block1.title}
                                    </h3>
                                    <div
                                        className="w-12 h-[2px] my-3"
                                        style={{ backgroundColor: "var(--brand-yellow, #f1ca73)" }}
                                    />
                                    <p className="text-sm sm:text-base text-gray-700 font-light leading-relaxed">
                                        {data.block1.text}
                                    </p>
                                </FadeIn>
                            </div>

                        </div>
                    </section>

                    {/* 5. BLOC 2 : CARTES SOMBRES DE RÉASSURANCE / MÉTRIQUES */}
                    <section className="py-16 px-6 md:px-12 bg-gray-50">
                        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

                            {/* Texte de présentation du bloc */}
                            <div className="lg:col-span-5 space-y-4">
                                <FadeIn direction="up">
                                    <h3 className="text-xl sm:text-2xl font-serif text-brand-blue-deep font-semibold uppercase">
                                        {data.block2.title}
                                    </h3>
                                    <div
                                        className="w-12 h-[2px] my-3"
                                        style={{ backgroundColor: "var(--brand-yellow, #f1ca73)" }}
                                    />
                                    <p className="text-sm sm:text-base text-gray-700 font-light leading-relaxed">
                                        {data.block2.text}
                                    </p>
                                </FadeIn>
                            </div>

                            {/* Grille 2x2 de boîtes sombres (Style Laplace) */}
                            <div className="lg:col-span-7 grid grid-cols-2 gap-4">
                                {data.block2.metrics.map((m, idx) => {
                                    const Icon = m.icon;
                                    return (
                                        <FadeIn key={idx} direction="up" delay={0.1 * idx}>
                                            <div
                                                className="p-6 sm:p-8 text-white flex flex-col items-center text-center space-y-3"
                                                style={{ backgroundColor: "var(--brand-blue-deep, #313E45)" }}
                                            >
                                                <Icon className="w-8 h-8 text-[#f1ca73]" />
                                                <span className="text-2xl sm:text-3xl font-serif font-bold">
                                                    {m.value}
                                                </span>
                                                <span className="text-xs sm:text-sm font-light text-gray-300 uppercase tracking-wider">
                                                    {m.label}
                                                </span>
                                            </div>
                                        </FadeIn>
                                    );
                                })}
                            </div>

                        </div>
                    </section>

                    {/* 6. BLOC 3 : SECTION BANDEAU DE SYNTHÈSE */}
                    <section className="py-12 md:py-20 px-6 md:px-12 max-w-7xl mx-auto">
                        <div className="bg-[#E8E2DC]/50 p-8 sm:p-12 md:p-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                            <div className="lg:col-span-8 space-y-4">
                                <h3 className="text-xl sm:text-2xl font-serif text-brand-blue-deep font-semibold uppercase">
                                    {data.block3.title}
                                </h3>
                                <p className="text-sm sm:text-base text-gray-700 font-light leading-relaxed">
                                    {data.block3.text}
                                </p>
                            </div>
                            <div className="lg:col-span-4 h-[200px] relative overflow-hidden shadow-md">
                                <Image
                                    src={data.block3.image}
                                    alt={data.block3.title}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>
                    </section>

                    {/* 7. SECTION NOS SOLUTIONS ASSOCIÉES AU BESOIN */}
                    <section
                        className="py-16 px-6 md:px-12 text-white"
                        style={{ backgroundColor: "var(--brand-blue-deep, #313E45)" }}
                    >
                        <div className="max-w-7xl mx-auto space-y-8">
                            <div>
                                <h2 className="text-xs font-serif font-bold tracking-widest text-[#f1ca73] uppercase">
                                    NOS SOLUTIONS ASSOCIÉES
                                </h2>
                                <h3 className="text-2xl sm:text-3xl font-serif font-semibold uppercase pt-1">
                                    Des véhicules d&apos;investissement ciblés
                                </h3>
                                <div className="w-12 h-[2px] bg-[#f1ca73] my-3" />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {data.solutions.map((sol, index) => (
                                    <FadeIn key={index} direction="up" delay={0.1 * index}>
                                        <div className="p-8 bg-white/5 border border-white/10 hover:border-[#f1ca73] transition-all duration-300 space-y-4">
                                            <h4 className="text-xl font-serif font-semibold text-white">
                                                {sol.title}
                                            </h4>
                                            <p className="text-sm text-gray-300 font-light leading-relaxed">
                                                {sol.description}
                                            </p>
                                            <Link
                                                href={`/solutions/${sol.slug}`}
                                                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#f1ca73] hover:underline pt-2"
                                            >
                                                <span>Découvrir la solution</span>
                                                <ArrowRight className="w-3.5 h-3.5" />
                                            </Link>
                                        </div>
                                    </FadeIn>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* 8. CTA FINAL : PARLER À UN CONSEILLER */}
                    <section className="py-16 px-6 md:px-12 bg-white text-center">
                        <div className="max-w-3xl mx-auto space-y-6">
                            <h2 className="text-2xl sm:text-4xl font-serif text-brand-blue-deep font-bold uppercase">
                                UN PROJET OU UNE QUESTION SUR VOTRE SITUATION ?
                            </h2>
                            <p className="text-sm sm:text-base text-gray-600 font-light">
                                Nos conseillers spécialisés sont à votre disposition pour réaliser un bilan patrimonial personnalisé sans engagement.
                            </p>
                            <div className="pt-4">
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center gap-3 px-8 py-4 bg-brand-blue-deep text-white font-serif text-xs sm:text-sm uppercase tracking-widest hover:bg-brand-blue-main transition-colors shadow-lg"
                                >
                                    <span>PRENDRE CONTACT AVEC UN CONSEILLER</span>
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>
                    </section>

                </div>
            </main>
            <Footer />
        </PageTransition>

    );
}