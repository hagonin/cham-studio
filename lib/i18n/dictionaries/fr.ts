/**
 * Source de vérité de la forme du dictionnaire. `en.ts` est typé contre ce
 * fichier : une clé manquante côté anglais casse `tsc`, elle ne retombe pas
 * silencieusement sur le français.
 *
 * Ici, de la prose uniquement. Les données structurées — services, prix,
 * projets — vivent dans `content/` : un projet n'est pas une chaîne traduite.
 */
export const fr = {
  meta: {
    title: 'Chạm Studio — design et développement web',
    description:
      'Studio indépendant à Montpellier. Sites vitrines et applications web, conçus et développés de bout en bout.',
  },
  nav: {
    label: 'Navigation principale',
    // L'étiquette du wordmark, qui ramène en haut de page.
    logoLabel: 'CHẠM — retour en haut',
    about: 'À propos',
    work: 'Projets',
    services: 'Services',
    contact: 'Contact',
    // Le bouton de la barre : même cible que « Contact », hors de la liste.
    contactMe: 'Écrivez-moi',
    skipToContent: 'Aller au contenu',
    // Le bouton porte les deux libellés : c'est le MÊME bouton qui bascule,
    // pas deux commandes. `aria-expanded` dit l'état, le libellé dit l'action.
    menu: 'Menu',
    close: 'Fermer',
    // L'indicateur sous le hero. Décoratif, mais VISIBLE : donc dans la langue
    // de la page, pas un « scroll » anglais posé sur une page française.
    scroll: 'Défiler',
  },
  brand: {
    name: 'Chạm',
    // Verrou de marque, pas de la prose : identique dans les deux locales. Le
    // « × » est le point de contact des deux métiers — c'est lui, et lui seul,
    // qui porte la couleur dans le hero.
    positioning: 'Design × Code',
  },
  // Le rideau d'ouverture. Les espaces insécables sont ceux du dessin : ils
  // tiennent les barres obliques et les points médians à distance de lecture.
  loader: {
    label: 'chạm \u00a0 / verbe / \u00a0 toucher.',
    note: 'APPROCHE \u00a0·\u00a0 CONTACT \u00a0·\u00a0 RÉVÉLATION',
  },
  footer: {
    location: 'Montpellier, France',
    legalNotice: 'Mentions légales',
    privacy: 'Confidentialité',
    rights: 'Tous droits réservés',
  },
  langSwitch: {
    label: 'Changer de langue',
    fr: 'Français',
    en: 'English',
  },
  /**
   * COPIE APPROUVÉE — voir `COPY_CONFIRMED` dans config.ts.
   * L'anglais de la page est celui du dessin, mot pour mot ; le français est
   * celui du deck `copy-fr.md`, écrit et non traduit. Les textes se remplacent
   * sans toucher au code : la structure est déjà typée.
   */
  home: {
    status: {
      clockLabel: 'Heure locale à Montpellier',
    },
    hero: {
      // Le hero du dessin, et rien d'autre : une ligne de repères, le logotype
      // DESIGN × CODE avec son bouton de contact, le portrait, la phrase et son
      // paragraphe, l'indicateur de défilement. Les libellés en capitales sont
      // LITTÉRAUX (copy-fr.md), pour que « Chạm » y garde son « Ạ ».
      eyebrow: ['CHẠM / VERBE / TOUCHER', 'UNE IDÉE DEVIENT UN PRODUIT AU CONTACT'],
      contactLabel: 'Établir le contact',
      // La phrase du dessin : c'est le <h1> de la page, sur deux lignes.
      title: ['Une touche humaine,', 'de l’idée au produit'],
      // Le chapeau (gras, lecture d'abord) et le corps (le parcours) : deux
      // paragraphes, pas un <strong> dans une seule phrase longue.
      intro: {
        lead: 'Chạm, c’est ma façon de faire le lien entre design et technologie pour donner vie à des produits numériques utiles, à partir d’une idée parfois encore très simple.',
        body: 'J’accompagne le projet de bout en bout : cadrage de l’idée, conception de l’expérience et de l’interface, développement, finalisation et mise en ligne.',
      },
      scrollLabel: 'Aller à la section 2 sur 5',
      // Le libellé du lien `mailto:` du bas du hero, au-dessus de l'adresse.
      collab: 'DISPONIBLE POUR COLLABORER',
    },
    touchPhilosophy: {
      // La scène tactile du dessin (copy-fr.md). Le numéro « 02 / 05 » encode la
      // place de la section dans la page (voir `lib/sections.ts`) sans en être
      // dérivé : changer l'ordre le périme. Les lignes sont rendues dans un
      // <h2> — texte réel dans le HTML servi — puis reprises par le canevas.
      meta: ['02 / 05', 'DESIGN × CODE', 'BOUGER · DÉFILER · TOUCHER'],
      hint: 'APPROCHEZ. POUSSEZ LES MOTS.',
      lines: [
        'JE CONÇOIS DES INTERFACES',
        'RÉFLÉCHIES ET J’EN FAIS',
        'DE VRAIS PRODUITS',
        'ON NE FAIT PAS QUE LIRE CHẠM',
        'ON LE TOUCHE',
      ],
    },
    about: {
      // Le bloc « à propos » du dessin (copy-fr.md). Le numéro « 03 » encode la
      // place de la section dans la page (voir `lib/sections.ts`) sans en être
      // dérivé. Les libellés en capitales sont LITTÉRAUX. La chronologie vit
      // dans `content/about.ts` : ce sont des enregistrements, pas de la prose.
      eyebrow: ['03 · À PROPOS', 'DESIGN × CODE'],
      title: ['Je construis là où le visuel', 'rencontre ce qui tourne sous le capot'],
      lede: 'Je dessine des interfaces et je les code moi-même. Pour vous, ça veut dire un seul interlocuteur, et rien qui se perd entre la maquette et le produit livré\u202f: ce que vous validez à l’écran, c’est ce que vos utilisateurs auront entre les mains.',
      photoLead: {
        caption: 'Un moment du processus\u202f: esquisser, prototyper ou construire.',
      },
      now: {
        eyebrow: 'MAINTENANT · EN COURS',
        line: ['Apprendre fait partie', 'de la pratique.'],
        paragraph:
          'Ce qui me motive n’a pas changé\u202f: construire quelque chose de vraiment utile aux personnes qui s’en servent, avec un code propre et une interface soignée. En quatre ans, je suis passée de Python à React, puis à Java et Angular. Le web bouge vite, et j’apprends à son rythme, pour que votre produit repose sur des pratiques actuelles.',
        // La place des anciennes pastilles d'outils (owner, 2026-10-12) : un
        // client n'a pas besoin des noms de marque, il a besoin de la méthode UX.
        design:
          'Avant d’écrire une ligne de code, je pars de vos utilisateurs\u202f: ce qu’ils cherchent, là où ils bloquent. Je pose le parcours, je le prototype dans Figma et je le structure en design system, pour que chaque écran reste cohérent. Une information dense devient lisible, une interface brute devient agréable à utiliser.',
        tooling:
          'J’utilise des outils d’IA agentique au quotidien. Ils me font gagner du temps, du prototype au refactoring, et ce temps va là où vous le verrez\u202f: le parcours de vos utilisateurs, l’architecture, les finitions. Je garde la main sur les choix techniques, je vérifie ce que produisent ces outils et je réponds de la qualité du code livré.',
      },
      invite: {
        eyebrow: ['LE PROCHAIN CHAPITRE', 'POURRAIT ÊTRE LE NÔTRE.'],
        headline: [
          'Un travail qui a du sens',
          'Des idées ambitieuses',
          'Une communication claire',
        ],
        paragraph:
          'J’ai envie de collaborer sur des projets qui ont du sens et de l’ambition, avec une communication claire à chaque étape. Si c’est le vôtre,',
        link: 'écrivez-moi',
      },
    },
    work: {
      // La section « travaux » du dessin (copy-fr.md). Les gabarits portent
      // `{title}`, `{n}` et `{total}` : la phrase s'écrit en entier dans chaque
      // langue. Les libellés en capitales sont LITTÉRAUX. Le « 04 » encode la
      // place de la section dans la page (voir `lib/sections.ts`).
      meta: ['04 / 05', 'PROJETS CHOISIS', 'DESIGN × CODE'],
      carouselLabel:
        'Aperçus des projets choisis. Faites glisser ou utilisez les flèches pour explorer.',
      hint: 'GLISSER POUR EXPLORER',
      unfold: '[ DÉPLIER + ]',
      fold: '[ REPLIER − ]',
      previous: 'Projet précédent',
      next: 'Projet suivant',
      select: 'Sélectionner {title}',
      unfoldLabel: 'Déplier les détails du projet {title}',
      foldLabel: 'Replier les détails du projet {title}',
      announceOpen: '{n} sur {total}\u202f: {title}. Détails ouverts.',
      announceClosed:
        '{n} sur {total}\u202f: {title}. Sélectionnez pour déplier les détails.',
      title: 'Projets choisis',
      lead: [
        'Quelques projets choisis',
        'De la première idée au produit qui fonctionne',
      ],
      explore: 'EXPLORER L’INTERFACE ↗',
      enlarge: 'Agrandir l’aperçu de {title}',
      lightbox: 'Aperçu du projet',
      close: 'FERMER ×',
      closeLabel: 'Fermer l’aperçu',
      // L'étude de cas en modale. La dialog est nommée par son `<h3>` (le titre
      // du projet), pas par un libellé : aucun `dialogLabel` ici. « FERMER × »
      // visible est celui de la visionneuse, `close` ci-dessus.
      links: {
        appStore: 'Voir sur l’App Store',
        googlePlay: 'Voir sur Google Play',
        demo: 'Voir la démo en ligne',
        code: 'Voir le code',
      },
      caseStudy: {
        open: 'Lire l’étude de cas',
        closeLabel: 'Fermer l’étude de cas',
        problem: 'Le problème',
        contribution: 'Ma contribution',
        approach: 'L’approche design × code',
        stack: 'Stack tech & design',
        design: 'Design',
        code: 'Code',
        result: 'Ce que j’ai validé',
      },
    },
    services: {
      title: 'Prestations',
      deliverablesLabel: 'Ce qui est livré',
      quoteOnRequest: 'Sur devis',
      open: 'Déplier',
      close: 'Replier',
    },
    process: {
      // Le bloc « prestations » : trois situations de client, pas les offres de
      // `content/services.ts`, qui n'ont plus de place sur la page. Aucune pile
      // technique n'est nommée ici : la liste d'outils plus bas la porte seule.
      // Le composant s'appelle encore `Process`. Le titre tient sur deux lignes, comme
      // « Derrière / Chạm » — deux éléments distincts, pas une phrase coupée.
      title: ['De la première idée', 'au dernier détail'],
      steps: [
        {
          title: 'Faire évoluer un produit existant',
          body: 'Votre produit tourne. Je m’adapte à votre code, vos tickets et revues, sans réécriture, mène chaque fonctionnalité de bout en bout, testée, et modernise l’interface sans coupure.',
        },
        {
          title: 'Lancer votre MVP',
          body: 'Vous avez une idée, pas encore de produit. Je la cadre avec vous, dessine les écrans clés, développe le front, le back et l’API, puis mets en ligne une première version à tester.',
        },
        {
          title: 'Créer votre site ou votre application web',
          body: 'Vous voulez un site vitrine, un site produit ou une application web. Je développe le front et le back, j’adapte l’interface à tous les écrans et je pose les bases du référencement.',
        },
      ],
      // Le bloc d'outils sous les disciplines. Les groupes et les outils sont
      // des données (`content/tools.ts`) : les marques ne se traduisent pas.
      tools: { title: 'Outils' },
    },
    faq: {
      // Les questions d'un client avant d’écrire. Le bloc n'est PAS dans la nav
      // (`SECTION_KEYS`) et n'a pas de numéro : les « / 05 » de la page restent
      // justes. Les réponses ne donnent aucun chiffre de prix, pour ne pas
      // contredire les tranches du formulaire de contact.
      title: 'Questions fréquentes',
      items: [
        {
          question: 'Comment le prix est-il fixé\u202f?',
          answer:
            'Après un premier appel gratuit, je vous envoie un devis à prix fixe. À la signature, vous versez un acompte de 30\u202f%\u202f; le reste se règle par étapes.',
        },
        {
          question: 'Combien de temps faut-il\u202f?',
          answer:
            'Comptez environ 2 à 4 semaines pour un site vitrine et 6 à 10 semaines pour un MVP, selon votre projet. Pour faire évoluer un produit existant, j’estime la durée dans le devis.',
        },
        {
          question: 'Que se passe-t-il après la mise en ligne\u202f?',
          answer:
            'Les corrections de bugs sont incluses pendant 30 jours. Ensuite, la maintenance se fait sur devis. Je vous remets le code, les accès et une courte documentation, et l’hébergement reste sur vos propres comptes.',
        },
        {
          question: 'Par où commencer\u202f?',
          answer:
            'Écrivez-moi par le formulaire de contact\u202f: ce que vous voulez construire, pour qui et pour quand. Je réponds sous 48 heures, les jours ouvrés.',
        },
      ],
    },
    contact: {
      // La section contact et son pied de page, tels que le dessin les écrit
      // (copy-fr.md). Les libellés en capitales sont LITTÉRAUX : un `<p>` en
      // majuscules par le CSS est refusé par `check:html`, et des capitales
      // accentuées ne se calculent pas, elles s'écrivent. Les flèches « ↗ » sont
      // décoratives et vivent dans le balisage, pas ici. Les gabarits du brouillon
      // portent `{name}`, `{email}`, `{message}`, `{phone}` et `{budget}` ; les
      // `value` des boutons radio voyagent dans ce brouillon, donc ils sont
      // localisés eux aussi. Le dernier choix du budget est celui coché d'office.
      eyebrow: 'ENGAGEONS LA CONVERSATION',
      title: {
        first: 'LES GRANDES IDÉES',
        bridge: 'COMMENCENT PAR',
        second: 'UNE TOUCHE HUMAINE',
      },
      form: {
        name: 'VOTRE NOM*',
        phone: 'TÉLÉPHONE',
        optional: '(FACULTATIF)',
        email: 'VOTRE E-MAIL*',
        message: 'COMMENT PUIS-JE VOUS AIDER\u202f?*',
        budgetLegend: 'BUDGET DU PROJET (EUR)',
        budget: [
          { label: 'MOINS DE 5 K€', value: 'Moins de 5 k€' },
          { label: '5–10 K€', value: '5–10 k€' },
          { label: '10 K€ ET +', value: '10 k€ et plus' },
          { label: 'À DISCUTER', value: 'À discuter' },
        ],
        submit: 'PARLONS DU PROJET',
        note: 'Ouvre votre messagerie avec les détails de votre projet. Rien n’est envoyé automatiquement.',
        ready:
          'Votre brouillon est prêt. Relisez-le et envoyez-le depuis votre messagerie.',
        retry: 'Ouvrir le brouillon',
        draft: {
          subject: 'Demande de projet — {name}',
          body: 'Bonjour CHẠM,\n\n{message}\n\nNom : {name}\nE-mail : {email}\nTéléphone : {phone}\nBudget du projet : {budget}',
          noPhone: 'Non renseigné',
        },
      },
      footer: {
        direct: 'Une conversation, c’est un bon début',
        navLabel: 'Navigation de pied de page',
        backToTop: '[ HAUT DE PAGE ↑ ]',
        newTab: '(s’ouvre dans un nouvel onglet)',
        meta: ['DESIGN × CODE', 'CONÇU ET DÉVELOPPÉ PAR CHẠM'],
        rights: 'CHẠM. TOUS DROITS RÉSERVÉS.',
        signature: 'CHẠM',
      },
    },
  },
  /**
   * La page /projects. Son travail est la PREUVE : les projets d'abord, la
   * personne ensuite. Une page intitulée d'après son auteur invite à passer.
   *
   * Le cadrage est la décision de design : des projets personnels, présentés
   * comme petits et terminés, se lisent comme un choix. Les mêmes projets
   * gonflés pour ressembler à des missions clientes se lisent comme du vide.
   */
  pricing: {
    // Les coefficients reposent sur un échantillon de deux : la mention rend le
    // provisoire visible au prospect plutôt qu'à nous seuls.
    indicative: 'Tarifs indicatifs 2026',
    from: 'À partir de',
    estimate: 'Estimation',
    /**
     * L'estimateur. Les intitulés des prestations ne sont PAS ici : ils
     * viennent de `content/services.ts`, sinon la même prestation porterait
     * deux noms sur la même page.
     */
    estimator: {
      title: 'Estimer votre projet',
      lead: 'Quatre questions pour un ordre de grandeur. Le résultat part par email avec votre configuration.',
      typeLegend: 'Quelle prestation ?',
      scaleLegend: 'Quelle ampleur ?',
      designLegend: 'Quel niveau de design ?',
      featuresLegend: 'Fonctionnalités',
      scales: {
        simple: 'Simple',
        standard: 'Standard',
        etendu: 'Étendu',
      },
      designs: {
        sobre: 'Sobre',
        surMesure: 'Sur mesure',
        signature: 'Signature',
      },
      features: {
        multilingue: 'Plusieurs langues',
        cms: 'Contenus modifiables',
        ecommerce: 'Vente en ligne',
        reservation: 'Prise de rendez-vous',
        compte: 'Comptes utilisateurs',
        integration: 'Connexion à un outil existant',
      },
      resultLabel: 'Estimation',
      durationLabel: 'Délai',
      weeks: 'semaines',
      // Le résultat doit se lire comme une estimation, pas comme un devis :
      // c'est la mention qui empêche la confusion, pas la fourchette.
      notAQuote:
        'Estimation indicative, pas un devis. Le prix définitif est arrêté après un échange.',
      cta: 'Envoyer cette configuration',
      mailSubject: 'Estimation — Chạm Studio',
      mailIntro: 'Bonjour, voici la configuration estimée sur le site :',
    },
  },
  notFound: {
    title: 'Page introuvable',
    body: 'Cette adresse ne mène nulle part.',
    back: 'Retour à l’accueil',
  },
};

// Pas de `as const` : le dictionnaire décrit une FORME, pas un jeu de valeurs.
// Avec des types littéraux, `en.ts` devrait répéter mot pour mot le français.
export type Dictionary = typeof fr;
