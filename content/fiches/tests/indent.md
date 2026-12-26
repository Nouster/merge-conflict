---
mot: INDENT
titre: "Indentation"
niveau: 2
voir_aussi: [FORMAT, LINTER, STYLE, AUTOFIX]
docs:
  - titre: "pytest – Get Started"
    url: https://docs.pytest.org/en/stable/getting-started.html
defis:
  - affirmation: "En YAML et en Python, le retrait fait partie de la syntaxe."
    reponse: vrai
    explication: "Il définit les blocs."
    phrase: "En Python et YAML, le retrait a un sens."
  - affirmation: "En Java, le retrait décide à quel `if` se rattache un `else`."
    reponse: faux
    explication: "Ce sont les accolades et la grammaire qui décident."
    phrase: "Croire qu'en Java le retrait change le rattachement d'un `else`."
---

## Définition

L'indentation est **le retrait en début de ligne qui montre l'imbrication**. Cosmétique en Java ou en JavaScript, elle fait partie de la syntaxe en Python et en YAML.

## Analogie

Les sous-titres d'un sommaire : leur décalage dit à quel chapitre ils appartiennent.

## En pratique

```yaml
jobs:
  test:                 # deux espaces : test appartient à jobs
    runs-on: ubuntu-latest
    steps:              # même retrait que runs-on
      - run: npm test
```

## Pièges courants

- Mélanger tabulations et espaces dans un fichier Python ou YAML.
- Croire qu'en Java le retrait change le rattachement d'un `else`.

## À retenir

- En Python et YAML, le retrait a un sens.
- Un formateur automatique évite les débats.
