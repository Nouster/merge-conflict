---
mot: CHECKSTYLE
titre: Checkstyle
niveau: 3
voir_aussi: [STYLE, LINT, FORMATAGE]
docs:
  - titre: Checkstyle – Documentation
    url: https://checkstyle.org/
defis:
  - affirmation: "Checkstyle trouve surtout des bugs de logique."
    reponse: faux
    explication: "Il vérifie surtout la forme : noms, indentation, longueur."
    phrase: "Checkstyle vérifie la forme du code."
  - affirmation: "Checkstyle peut faire échouer la construction si une règle n'est pas respectée."
    reponse: vrai
    explication: "Avec son plugin Maven."
    phrase: "Checkstyle peut faire échouer la construction."
---

## Définition

**Checkstyle** vérifie que le code Java respecte des **règles de forme** : nommage, indentation, longueur des lignes, accolades, Javadoc. Branché sur Maven, il peut **bloquer** la construction.

## Analogie

Un correcteur de présentation : il vérifie les marges et les titres, pas l'argumentation.

## En pratique

```bash
# Vérifier les règles de style (configuration Google fournie avec Checkstyle)
mvn checkstyle:check -Dcheckstyle.config.location=google_checks.xml
```

## Pièges courants

- Attendre de Checkstyle qu'il trouve des bugs : c'est le rôle d'autres outils.
- Activer des règles que l'équipe n'a pas choisies : on les contourne.

## À retenir

- Checkstyle vérifie la forme du code.
- Checkstyle peut faire échouer la construction.
