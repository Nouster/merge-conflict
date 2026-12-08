---
mot: FAILLE
titre: Faille
niveau: 1
voir_aussi: [OWASP, CHIFFRER]
docs:
  - titre: ANSSI – Bulletins et alertes de sécurité (CERT-FR)
    url: https://www.cert.ssi.gouv.fr/
defis:
  - affirmation: "Un logiciel sans faille connue n'a pas besoin de mises à jour de sécurité."
    reponse: faux
    explication: "Des failles sont découvertes chaque jour : il faut mettre à jour régulièrement."
    phrase: "Repousser les mises à jour : la plupart des attaques exploitent des failles déjà corrigées."
  - affirmation: "Une faille « zero-day » n'a pas encore de correctif."
    reponse: vrai
    explication: "L'éditeur a eu « zéro jour » pour la corriger."
    phrase: "Zero-day : pas encore de correctif."
---

## Définition

Une **faille** (ou vulnérabilité) est une **erreur** dans un logiciel ou sa configuration qu'un attaquant peut **exploiter** : lire des données, prendre le contrôle, bloquer le service. La plupart des attaques réussies utilisent des failles déjà connues et corrigées, mais pas encore installées.

## Analogie

Une fenêtre mal fermée : la maison a l'air sûre, mais un cambrioleur attentif passe par là.

## En pratique

```bash
# Lister les dépendances npm qui ont une faille connue
npm audit
# Installer les versions corrigées compatibles
npm audit fix
```

## Pièges courants

- Repousser les mises à jour : la plupart des attaques exploitent des failles déjà corrigées.
- Oublier les dépendances : une faille dans une bibliothèque est une faille dans ton projet.

## À retenir

- Une erreur exploitable par un attaquant.
- Zero-day : pas encore de correctif.
- Mettre à jour vite, dépendances comprises.
