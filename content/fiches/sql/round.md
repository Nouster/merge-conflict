---
mot: ROUND
titre: ROUND
niveau: 3
voir_aussi: [CEIL, FLOOR, TRUNC]
docs:
  - titre: PostgreSQL – Fonctions mathématiques
    url: https://www.postgresql.org/docs/current/functions-math.html
defis:
  - affirmation: "En PostgreSQL, `round` sur numeric départage les cas médians en s'éloignant de zéro."
    reponse: vrai
    explication: "Pour numeric, 2.5 donne 3 : le .5 part vers l'extérieur de zéro."
    phrase: "Pour numeric, un .5 part vers l'extérieur de zéro : `round(2.5)` donne 3."
  - affirmation: "`ROUND` coupe simplement les décimales sans arrondir."
    reponse: faux
    explication: "`ROUND` arrondit au plus proche ; c'est `TRUNC` qui coupe sans arrondir."
    phrase: "`TRUNC` coupe sans arrondir ; `ROUND` arrondit au plus proche."
---

## Définition

**`ROUND`** arrondit un nombre au nombre de décimales demandé, en prenant la valeur la plus proche. Le traitement des cas médians (un nombre qui finit par ,5) dépend du type de données et du moteur.

## Analogie

Le caissier qui arrondit la monnaie au centime le plus proche : il ne tronque pas, il choisit le voisin le plus proche.

## En pratique

```text
-- PostgreSQL
SELECT round(2.5::numeric);        -- 3
SELECT round(2.5::double precision); -- dépend de la plateforme (souvent 2)
```

## Pièges courants

- Pour numeric, un .5 part vers l'extérieur de zéro : `round(2.5)` donne 3.
- Pour double precision, le cas médian dépend de la plateforme : ne pas s'y fier pour de l'argent, utiliser numeric.

## À retenir

- `ROUND` arrondit au plus proche ; `TRUNC` coupe sans arrondir.
- Pour les montants, utiliser un type `numeric`.
- Le mode d'arrondi des cas médians dépend du moteur.
- `TRUNC` coupe sans arrondir ; `ROUND` arrondit au plus proche.
