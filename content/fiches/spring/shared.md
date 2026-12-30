---
mot: SHARED
titre: "Verrou partagé"
niveau: 3
voir_aussi: ["PESSIMIST", "CLAIM"]
docs:
  - titre: "Spring Framework – Data Access"
    url: https://docs.spring.io/spring-framework/reference/data-access.html
defis:
  - affirmation: "FOR SHARE permet à d'autres transactions de lire la ligne."
    reponse: vrai
    explication: "Seules les écritures sont bloquées."
    phrase: "Lectures concurrentes autorisées"
  - affirmation: "FOR SHARE interdit toute lecture concurrente de la ligne."
    reponse: faux
    explication: "Il autorise les lectures, pas les écritures."
    phrase: "Lectures concurrentes autorisées"
---

## Définition

Verrou de **lecture** : d'autres transactions peuvent lire la ligne, mais aucune ne peut la modifier.

## Analogie

Comme un livre en bibliothèque : plusieurs personnes le lisent, personne ne le réécrit.

## En pratique

```text
SELECT * FROM compte WHERE id = 1 FOR SHARE;
```

## Pièges courants

- Croire qu'il empêche de lire : il bloque seulement les écritures.
- Vouloir écrire sous deux verrous partagés : chacun attend l'autre, c'est l'interblocage.

## À retenir

- Lectures concurrentes autorisées
- Écriture bloquée
