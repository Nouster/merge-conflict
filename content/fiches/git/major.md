---
mot: "MAJOR"
titre: "Version majeure"
niveau: 2
voir_aussi: [BREAKING, MINOR]
docs:
  - titre: "Documentation référence – Version majeure"
    url: https://semver.org/lang/fr/
defis:
  - affirmation: "Un correctif fait monter le numéro majeur."
    reponse: faux
    explication: "Il monte le dernier numéro."
    phrase: "Cacher un changement cassant dans une mineure."
  - affirmation: "1.9.0 peut devenir 2.0.0."
    reponse: vrai
    explication: "C'est le premier numéro."
    phrase: "C'est le premier numéro."
---

## Définition

Le numéro **majeur** monte quand la **compatibilité est cassée**.

## Analogie

Une nouvelle édition qui ne reprend pas l'ancienne pagination.

## En pratique

```bash
git tag v3.0.0
```

## Pièges courants

- Cacher un changement cassant dans une mineure.
- Craindre de monter le majeur.

## À retenir

- C'est le premier numéro.
- Il annonce une rupture.
