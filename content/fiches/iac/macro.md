---
mot: MACRO
titre: Macro Jinja
niveau: 2
voir_aussi: [JINJA, TEMPLATES, INCLUDE]
docs:
  - titre: Documentation de Jinja – Macros
    url: https://jinja.palletsprojects.com/en/stable/templates/#macros
defis:
  - affirmation: "Une macro d'un autre fichier est visible sans rien faire."
    reponse: faux
    explication: "Il faut l'importer avec `import` ou `from`."
    phrase: "Oublier l'import d'une macro définie ailleurs."
  - affirmation: "Une macro accepte des paramètres."
    reponse: vrai
    explication: "Comme une fonction."
    phrase: "Une fonction de modèle."
---

## Définition

Une **macro** est un **bloc de modèle réutilisable**, nommé et paramétré. Elle évite de recopier le même texte.

## Analogie

Un tampon à trous : on change les valeurs, la mise en forme reste.

## En pratique

```text
{% macro serveur(nom, port=80) %}
server {{ nom }}:{{ port }};
{% endmacro %}
{{ serveur("web1") }} {# appel #}
```

## Pièges courants

- Oublier l'import d'une macro définie ailleurs.
- En faire une pour un texte utilisé une seule fois.

## À retenir

- Une fonction de modèle.
- On l'appelle avec `{{ nom() }}`.
