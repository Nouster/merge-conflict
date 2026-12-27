---
mot: SEMVER
titre: "Versionnage sémantique"
niveau: 1
voir_aussi: [PACKAGE, SMOKE, WRAPPER]
docs:
  - titre: "semver.org – Versionnage sémantique"
    url: https://semver.org/
defis:
  - affirmation: "`^18.2.0` accepte des mineures plus récentes."
    reponse: vrai
    explication: "Le chiffre qui change annonce le risque de la mise à jour."
    phrase: "MAJOR.MINOR.PATCH."
  - affirmation: "`^18.2.0` épingle exactement cette version."
    reponse: faux
    explication: "Changer l'API sans monter la majeure casse les utilisateurs."
    phrase: "`^18.2.0` n'épingle pas une version : il accepte les mineures suivantes."
---

## Définition

**SemVer** numérote en `majeur.mineur.correctif`. Le chiffre qui change annonce le risque de la mise à jour.

## Analogie

Un code couleur sur les mises à jour.

## En pratique

```json
{ "dependencies": { "react": "^18.2.0" } }
```

## Pièges courants

- `^18.2.0` n'épingle pas une version : il accepte les mineures suivantes.
- Changer l'API sans monter la majeure casse les utilisateurs.

## À retenir

- MAJOR.MINOR.PATCH.
- Le numéro annonce le risque.
