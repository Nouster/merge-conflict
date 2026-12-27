---
mot: LOCK
titre: "Verrou (lock)"
niveau: 2
voir_aussi: ["SALT", "UNIT"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Le verrou optimiste s'appuie souvent sur une colonne de version."
    reponse: vrai
    explication: "Une écriture avec une version périmée est refusée."
    phrase: "Pessimiste : on verrouille d'abord ; optimiste : on vérifie après."
  - affirmation: "Le verrou optimiste bloque la ligne dès la lecture."
    reponse: faux
    explication: "C'est le verrou pessimiste qui bloque dès le départ."
    phrase: "FOR UPDATE bloque les autres écritures et verrous sur la ligne."
---

## Définition

Mécanisme qui **bloque** l'accès concurrent à une donnée. Le **verrou pessimiste** la bloque dès la lecture, le **verrou optimiste** la vérifie à l'écriture.

## Analogie

Comme une salle de réunion réservée : un seul groupe à la fois.

## En pratique

```text
SELECT * FROM compte WHERE id = 1 FOR UPDATE; -- verrou posé sur la ligne
```

## Pièges courants

- FOR UPDATE bloque les autres écritures et verrous sur la ligne.
- Un verrou optimiste ne bloque rien à la lecture : il détecte un conflit.

## À retenir

- Pessimiste : on verrouille d'abord ; optimiste : on vérifie après.
- @Version sert au verrou optimiste en JPA.
