---
mot: TEMPLATE
titre: TEMPLATE
niveau: 2
voir_aussi: [DATABASE, SCHEMA]
docs:
  - titre: Documentation PostgreSQL – bases modèles
    url: https://www.postgresql.org/docs/current/manage-ag-templatedbs.html
defis:
  - affirmation: "template0 contient vos données de production."
    reponse: faux
    explication: "template0 est un modèle vierge, sans données."
    phrase: "Dans PostgreSQL, `template0` sert de modèle vierge"
  - affirmation: "`CREATE DATABASE … TEMPLATE` crée une base à partir d'un modèle."
    reponse: vrai
    explication: "La nouvelle base reprend le contenu du modèle choisi."
    phrase: "`CREATE DATABASE … TEMPLATE` crée une base à partir d'un modèle."
---

## Définition

**Un modèle** (`TEMPLATE`) est la base dont on part pour en créer une nouvelle, avec ses tables et ses réglages copiés. Dans PostgreSQL, `template0` sert de modèle vierge, et `template1` est la base modèle utilisée par défaut.

## Analogie

Un moule à gâteau : chaque nouveau gâteau sort identique au moule, sans qu'il faille recopier la recette à la main.

## En pratique

```text
-- PostgreSQL
CREATE DATABASE merge_test TEMPLATE template0;
```

## Pièges courants

- Croire que `template1` est toujours vierge : il peut contenir des objets ajoutés par l'administrateur, qui seront copiés.
- Copier une base active sans précaution : PostgreSQL refuse si elle a des connexions ouvertes.

## À retenir

- `CREATE DATABASE … TEMPLATE` crée une base à partir d'un modèle.
- `template0` est le modèle à utiliser pour repartir de zéro.
- Un modèle propre évite de copier des objets inutiles.
