---
mot: CODE
titre: "Code"
niveau: 1
voir_aussi: [TAG, BADGE, DEBUG]
docs:
  - titre: "Documentation Git – Code source"
    url: https://git-scm.com/book/en/v2
defis:
  - affirmation: "La configuration peut se versionner comme le code."
    reponse: vrai
    explication: "La machine le compile ou l'interprète."
    phrase: "Texte écrit par des humains."
  - affirmation: "Retirer un secret du fichier l'efface aussi de l'historique."
    reponse: faux
    explication: "Un secret écrit dedans reste dans l'historique."
    phrase: "Le code n'est pas seulement l'application : la configuration et l'infrastructure se versionnent aussi."
---

## Définition

Le **code** source est le texte que les développeurs écrivent. Un **code de sortie** est le nombre qu'un programme renvoie en finissant : `0` veut dire réussite.

## Analogie

La partition avant le concert.

## En pratique

```bash
git add src/ && git commit -m "feat: panier"
```

## Pièges courants

- Le code n'est pas seulement l'application : la configuration et l'infrastructure se versionnent aussi.
- Un secret écrit dedans reste dans l'historique.

## À retenir

- Texte écrit par des humains.
- Versionné, il se relit.
