---
mot: SCA
titre: Analyse de composition logicielle
niveau: 3
voir_aussi: [CVE, DEPENDABOT, SAST]
docs:
  - titre: OWASP – Dependency-Check
    url: https://owasp.org/www-project-dependency-check/
defis:
  - affirmation: "La SCA analyse le code que tu as écrit."
    reponse: faux
    explication: "Elle analyse les composants tiers."
    phrase: "La SCA analyse les composants tiers, pas ton code."
  - affirmation: "Une alerte SCA sur une fonction jamais appelée peut être moins urgente."
    reponse: vrai
    explication: "L'atteignabilité compte."
    phrase: "L'atteignabilité aide à prioriser les alertes."
---

## Définition

La **SCA** (Software Composition Analysis) inventorie les **composants tiers** d'un projet, dépendances indirectes comprises, et les croise avec les **failles connues** et les licences. Elle complète le SAST, qui analyse ton propre code.

## Analogie

Vérifier les rappels de produits sur chaque ingrédient d'une recette.

## En pratique

```bash
trivy fs --scanners vuln .      # failles connues dans les dépendances du projet
```

## Pièges courants

- Traiter toutes les alertes au même niveau sans regarder si le code vulnérable est utilisé.
- Lancer l'analyse une fois puis l'oublier : de nouvelles failles sortent chaque jour.

## À retenir

- La SCA analyse les composants tiers, pas ton code.
- L'atteignabilité aide à prioriser les alertes.
