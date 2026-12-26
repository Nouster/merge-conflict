---
mot: MINOR
titre: "Version mineure"
niveau: 1
voir_aussi: [NOTES, POM, UNIT]
docs:
  - titre: "semver.org – Version mineure"
    url: https://semver.org/
defis:
  - affirmation: "Une nouveauté compatible augmente la mineure."
    reponse: vrai
    explication: "L'ancien code continue de marcher."
    phrase: "Deuxième chiffre."
  - affirmation: "Une simple correction augmente la mineure."
    reponse: faux
    explication: "Le correctif repart à zéro."
    phrase: "Il ne sert pas aux corrections seules : celles-ci touchent le troisième chiffre."
---

## Définition

Le numéro **mineur** augmente pour une nouveauté compatible. L'ancien code continue de marcher.

## Analogie

Une nouvelle option sur le même appareil.

## En pratique

```text
2.4.1 devient 2.5.0
```

## Pièges courants

- Il ne sert pas aux corrections seules : celles-ci touchent le troisième chiffre.
- Le correctif repart à zéro.

## À retenir

- Deuxième chiffre.
- Ajout compatible.
