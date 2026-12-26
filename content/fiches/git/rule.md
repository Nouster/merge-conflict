---
mot: "RULE"
titre: "Règle de protection"
niveau: 1
voir_aussi: ["PROTECTION"]
docs:
  - titre: "Documentation GitHub – Règle de protection"
    url: https://docs.github.com/en/get-started/learning-about-github/github-glossary
defis:
  - affirmation: "Une règle modifie le code."
    reponse: faux
    explication: "Elle limite les actions."
    phrase: "Protéger sans prévenir l'équipe."
  - affirmation: "Les rulesets regroupent des règles."
    reponse: vrai
    explication: "Une règle protège une branche."
    phrase: "Une règle protège une branche."
---

## Définition

Une **règle** **protège une branche** : relecture obligatoire, contrôles réussis, pas de push forcé.

## Analogie

Une consigne affichée à l'entrée du chantier.

## En pratique

```bash
gh ruleset list
gh ruleset check main
```

## Pièges courants

- Protéger sans prévenir l'équipe.
- Se donner des dérogations en permanence.

## À retenir

- Une règle protège une branche.
- Elle évite les erreurs sur `main`.
