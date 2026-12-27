---
mot: RULESET
titre: "Ensemble de règles (ruleset)"
niveau: 3
voir_aussi: [RULE, LINT, CONFIG]
docs:
  - titre: "PMD – Making rulesets"
    url: https://docs.pmd-code.org/latest/pmd_userdocs_making_rulesets.html
defis:
  - affirmation: "Un ruleset versionné donne les mêmes règles à toute l'équipe."
    reponse: vrai
    explication: "Il suit le code."
    phrase: "Les règles se versionnent avec le code."
  - affirmation: "Activer toutes les règles disponibles est le meilleur point de départ."
    reponse: faux
    explication: "Trop d'alertes les rend invisibles."
    phrase: "Activer toutes les règles d'un coup : les alertes noient les vraies."
---

## Définition

Un **ruleset** est **une liste de règles activées ensemble**, avec leurs réglages. PMD le décrit en XML ; GitHub emploie le même mot pour des règles de protection de branches.

## Analogie

Le règlement d'un tournoi : un seul document pour tous les matchs.

## En pratique

```xml
<?xml version="1.0"?>
<ruleset name="equipe"
         xmlns="http://pmd.sourceforge.net/ruleset/2.0.0">
  <description>Règles de l'équipe</description>
  <rule ref="category/java/bestpractices.xml"/>
  <rule ref="category/java/errorprone.xml/EmptyCatchBlock"/>
</ruleset>
```

## Pièges courants

- Activer toutes les règles d'un coup : les alertes noient les vraies.
- Garder le ruleset sur un poste au lieu de le versionner.

## À retenir

- Les règles se versionnent avec le code.
- Commencer petit puis élargir.
