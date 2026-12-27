---
mot: ELSE
titre: else (Jinja)
niveau: 2
voir_aussi: [ENDFOR, TEMPLATES]
docs:
  - titre: Documentation de Jinja – If
    url: https://jinja.palletsprojects.com/en/stable/templates/#if
defis:
  - affirmation: "En Jinja, else doit répéter la condition du if."
    reponse: faux
    explication: "else ne prend aucune condition."
    phrase: "Ajouter une condition à else : c'est le rôle de elif."
  - affirmation: "else désigne la branche prise quand les conditions précédentes sont fausses."
    reponse: vrai
    explication: "C'est le cas par défaut."
    phrase: "else couvre tous les autres cas."
---

## Définition

**`else`** ouvre la **branche prise quand la condition est fausse**. Dans un modèle Jinja, elle évite de laisser une valeur vide.

## Analogie

Le plan B : s'il pleut on reste, sinon on sort.

## En pratique

```text
{% if ssl %}
listen 443;
{% else %}
listen 80;
{% endif %}
```

## Pièges courants

- Ajouter une condition à else : c'est le rôle de elif.
- Oublier `endif` après la branche.

## À retenir

- else couvre tous les autres cas.
- Toujours avant `endif`.
