---
mot: IMMUTABLE
titre: IMMUTABLE (fonction immuable)
niveau: 3
voir_aussi: [INDEX, PLPGSQL, ROUTINE]
docs:
  - titre: Documentation PostgreSQL – Volatilité des fonctions
    url: https://www.postgresql.org/docs/current/xfunc-volatility.html
defis:
  - affirmation: "PostgreSQL vérifie qu'une fonction déclarée IMMUTABLE ne lit pas la base."
    reponse: faux
    explication: "C'est une promesse du développeur, que PostgreSQL ne contrôle pas."
    phrase: "`IMMUTABLE` est une promesse du développeur : PostgreSQL ne vérifie pas que la fonction est vraiment pure."
  - affirmation: "Une fonction qui appelle now() ne doit pas être déclarée IMMUTABLE."
    reponse: vrai
    explication: "Son résultat change avec le temps : un index garderait une valeur périmée."
    phrase: "Une fonction qui lit une table ou appelle `now()` ne doit pas être `IMMUTABLE` : l'index garderait un résultat périmé."
---

## Définition

`IMMUTABLE` déclare qu'une fonction renvoie toujours le même résultat pour les mêmes arguments, sans lire la base. PostgreSQL peut alors la précalculer et l'utiliser dans un index.

## Analogie

Une table de multiplication imprimée : 7 × 8 vaut toujours 56, inutile de refaire le calcul. Une base, elle, peut changer, et la table imprimée non.

## En pratique

```text
-- PostgreSQL : fonction pure, utilisable dans un index
CREATE FUNCTION carre(x INTEGER) RETURNS INTEGER
  LANGUAGE sql IMMUTABLE AS $$ SELECT x * x $$;

CREATE INDEX idx_carre ON produit (carre(id));
```

## Pièges courants

- `IMMUTABLE` est une promesse du développeur : PostgreSQL ne vérifie pas que la fonction est vraiment pure.
- Une fonction qui lit une table ou appelle `now()` ne doit pas être `IMMUTABLE` : l'index garderait un résultat périmé.

## À retenir

- `IMMUTABLE` : même résultat pour les mêmes arguments, sans lecture de la base.
- Par défaut, une fonction est `VOLATILE` ; `STABLE` reste constante pendant une requête.
- Une fonction `IMMUTABLE` peut servir à un index fonctionnel.
