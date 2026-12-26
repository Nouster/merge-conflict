---
mot: LOGIN
titre: LOGIN
niveau: 1
voir_aussi: [USER, PASSWORD, CONNEXION]
docs:
  - titre: Documentation PostgreSQL – psql
    url: https://www.postgresql.org/docs/current/app-psql.html
defis:
  - affirmation: "Le login est le mot de passe de la base."
    reponse: faux
    explication: "Le login est le nom d'utilisateur ; le mot de passe est le secret qui l'accompagne."
    phrase: "Le login identifie la session."
  - affirmation: "Un login partagé par plusieurs personnes rend les actions difficiles à tracer."
    reponse: vrai
    explication: "On ne sait plus qui a fait quoi sur la base."
    phrase: "Chaque personne ou application a son propre compte."
---

## Définition

Un **login** est le nom d'utilisateur qui ouvre une session sur un serveur, en général avec un mot de passe. Il détermine ce que la session a le droit de faire.

## Analogie

C'est le badge d'un employé : il indique qui entre, et les portes ouvertes dépendent de ce badge.

## En pratique

```text
psql -h localhost -U app -d boutique
# psql demande ensuite le mot de passe du compte app
```

## Pièges courants

- Partager un même login entre plusieurs personnes : impossible de savoir qui a modifié quoi.
- Confondre le login (identifiant) et le mot de passe (secret).

## À retenir

- Le login identifie la session.
- Chaque personne ou application a son propre compte.
- Les droits suivent le compte, pas la personne.
