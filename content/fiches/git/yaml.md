---
mot: "YAML"
titre: "YAML"
niveau: 2
voir_aussi: [YML, ENV]
docs:
  - titre: "Documentation référence – YAML"
    url: https://yaml.org/spec/1.2.2/
defis:
  - affirmation: "En YAML, l'indentation est décorative."
    reponse: faux
    explication: "Elle a un sens."
    phrase: "Indenter avec des tabulations."
  - affirmation: "Une liste commence par un tiret."
    reponse: vrai
    explication: "L'indentation donne la structure."
    phrase: "L'indentation donne la structure."
---

## Définition

**YAML** est un format de configuration où la **structure vient de l'indentation**.

## Analogie

Un plan à puces où le retrait compte.

## En pratique

```bash
cat .github/workflows/ci.yml
```

## Pièges courants

- Indenter avec des tabulations.
- Oublier des guillemets autour d'une valeur ambiguë.

## À retenir

- L'indentation donne la structure.
- Les tabulations sont interdites pour indenter.
