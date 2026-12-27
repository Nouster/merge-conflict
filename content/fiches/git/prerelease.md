---
mot: "PRERELEASE"
titre: "Préversion"
niveau: 2
voir_aussi: [SEMVER, CHANNEL]
docs:
  - titre: "Documentation GitHub – Préversion"
    url: https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases
defis:
  - affirmation: "Une préversion devient « latest » d'office."
    reponse: faux
    explication: "Elle ne l'est pas."
    phrase: "La présenter comme la dernière version stable."
  - affirmation: "Elle sert à recueillir des retours."
    reponse: vrai
    explication: "Elle est marquée comme pas prête."
    phrase: "Elle est marquée comme pas prête."
---

## Définition

Une **préversion** est une release **signalée comme non finale**.

## Analogie

L'avant-première d'un film.

## En pratique

```bash
gh release create v2.0.0-rc.1 --prerelease
```

## Pièges courants

- La présenter comme la dernière version stable.
- Oublier de publier la version finale ensuite.

## À retenir

- Elle est marquée comme pas prête.
- Un suffixe comme `-rc.1` la signale.
