---
mot: INDENT
titre: "Indentation"
niveau: 1
voir_aussi: [HOSTED, PATHS, UBUNTU]
docs:
  - titre: "yaml.org – Indentation"
    url: https://yaml.org/spec/1.2.2/
defis:
  - affirmation: "En YAML, on décale avec des espaces."
    reponse: vrai
    explication: "En YAML, elle donne la structure."
    phrase: "La structure vient du décalage."
  - affirmation: "YAML accepte les tabulations pour indenter."
    reponse: faux
    explication: "Un niveau de travers change le sens sans erreur visible."
    phrase: "Une tabulation n'est pas permise en YAML : il faut des espaces."
---

## Définition

L'**indentation** est le décalage en début de ligne. En YAML, elle donne la structure.

## Analogie

Les retraits d'un plan qui montrent les sous-parties.

## En pratique

```yaml
jobs:
  test:             # sous jobs
    runs-on: ubuntu-latest
```

## Pièges courants

- Une tabulation n'est pas permise en YAML : il faut des espaces.
- Un niveau de travers change le sens sans erreur visible.

## À retenir

- La structure vient du décalage.
- Des espaces, jamais de tabulations.
