---
mot: ALPHA
titre: "Version alpha"
niveau: 2
voir_aussi: [BUILD, STABLE, ACCEPTANCE, BUGS]
docs:
  - titre: "Semantic Versioning"
    url: https://semver.org/
defis:
  - affirmation: "La version `1.0.0-alpha` précède la version `1.0.0`."
    reponse: vrai
    explication: "C'est la règle du versionnage sémantique."
    phrase: "Un suffixe de préversion passe avant la version finale."
  - affirmation: "`1.0.0-alpha` est plus récente que `1.0.0`."
    reponse: faux
    explication: "La préversion vient avant."
    phrase: "Croire que `1.0.0-alpha` est plus récente que `1.0.0`."
---

## Définition

Une version **alpha** est **une préversion précoce et instable**, essayée surtout en interne. La bêta vient ensuite, auprès d'utilisateurs extérieurs.

## Analogie

La première répétition d'une pièce : entre soi, avant l'avant-première devant un public.

## En pratique

```text
1.0.0-alpha   < 1.0.0-alpha.1
1.0.0-alpha.1 < 1.0.0-beta
1.0.0-beta    < 1.0.0
```

## Pièges courants

- Mettre une alpha en production comme une version finale.
- Croire que `1.0.0-alpha` est plus récente que `1.0.0`.

## À retenir

- Alpha : tôt et en interne.
- Un suffixe de préversion passe avant la version finale.
