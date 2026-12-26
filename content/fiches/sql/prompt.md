---
mot: PROMPT
titre: PROMPT
niveau: 1
voir_aussi: ["SHELL", "TERMINAL", "CONNECTION"]
docs:
  - titre: "Documentation PostgreSQL – psql"
    url: https://www.postgresql.org/docs/current/app-psql.html
defis:
  - affirmation: "L’invite est le texte qu’un outil affiche pour signaler qu’il attend votre saisie."
    reponse: vrai
    explication: "Dans psql, on voit par exemple `boutique=>`."
    phrase: "L’invite attend votre saisie."
  - affirmation: "Le signe `=#` indique que la requête a été exécutée."
    reponse: faux
    explication: "`=#` indique un superutilisateur ; `=>` un utilisateur normal."
    phrase: "Croire que `=>` ou `=#` font partie de la requête : ce sont des signes affichés."
---

## Définition

L’**invite** (en anglais *prompt*) est le texte qu’un outil affiche pour montrer qu’il attend une saisie. Dans psql, `boutique=>` indique la base et un utilisateur normal ; `=#` un superutilisateur.

## Analogie

Le « Bonjour, que puis-je pour vous ? » du guichet : il signale que la machine attend votre demande.

## En pratique

```text
boutique=> SELECT count(*) FROM client;
boutique=> \q
```

## Pièges courants

- Croire que `=>` ou `=#` font partie de la requête : ce sont des signes affichés.
- Dans psql, oublier le point-virgule final : psql attend la suite au lieu d’exécuter.

## À retenir

- L’invite attend votre saisie.
- `=>` utilisateur normal, `=#` superutilisateur.
- Terminer par `;` dans psql.
