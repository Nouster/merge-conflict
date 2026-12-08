---
mot: SAST
titre: SAST
niveau: 3
voir_aussi: [PENTEST, EVAL, XXE]
docs:
  - titre: OWASP – Source Code Analysis Tools
    url: https://owasp.org/www-community/Source_Code_Analysis_Tools
defis:
  - affirmation: "Une analyse SAST sans alerte prouve que l'application n'a pas de faille."
    reponse: faux
    explication: "Elle ne voit ni les erreurs de configuration ni la logique métier."
    phrase: "Croire qu'aucune alerte veut dire aucune faille : il ne voit ni la configuration ni la logique métier."
  - affirmation: "Une analyse SAST peut tourner à chaque pull request."
    reponse: vrai
    explication: "Elle ne demande pas d'application en marche."
    phrase: "En CI, à chaque pull request."
---

## Définition

Le **SAST** (Static Application Security Testing) analyse le **code source sans l'exécuter** pour repérer des motifs dangereux : `eval`, requête SQL construite par concaténation, secret écrit en dur. Son pendant, le **DAST**, attaque l'application en marche, de l'extérieur.

## Analogie

Relire les plans d'une maison avant de la construire : on voit les escaliers sans rampe, pas la porte laissée ouverte un soir.

## En pratique

```bash
# Analyse statique du dépôt, à chaque pull request
semgrep scan --config auto --error .
```

## Pièges courants

- Croire qu'aucune alerte veut dire aucune faille : il ne voit ni la configuration ni la logique métier.
- Laisser les faux positifs s'accumuler : plus personne ne lit les alertes.

## À retenir

- Analyser le code sans l'exécuter.
- En CI, à chaque pull request.
- DAST : l'application en marche, de l'extérieur.
