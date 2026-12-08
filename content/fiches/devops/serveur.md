---
mot: SERVEUR
titre: Serveur
niveau: 1
voir_aussi: [DEPLOIEMENT, ENVIRONNEMENT, CONTENEUR]
docs:
  - titre: Wikipédia – Serveur informatique
    url: https://fr.wikipedia.org/wiki/Serveur_informatique
defis:
  - affirmation: "Modifier un serveur à la main en production est sans conséquence."
    reponse: faux
    explication: "Il devient impossible à recréer."
    phrase: "Modifier un serveur à la main en production : il devient impossible à recréer."
  - affirmation: "Un serveur doit être jetable et recréable à l'identique."
    reponse: vrai
    explication: "Décrit dans du code."
    phrase: "Jetable et recréable à l'identique."
---

## Définition

Un **serveur** est une machine (physique, virtuelle ou un conteneur) qui fait tourner l'application et répond aux requêtes de ses utilisateurs. On le préfère **jetable** : on le recrée à l'identique à partir d'une image ou d'un script, plutôt que de le modifier à la main.

## Analogie

Un food truck plutôt qu'un restaurant : si le camion tombe en panne, on en sort un autre, équipé exactement pareil, et le service reprend.

## En pratique

```bash
ssh deploy@serveur.example.org
systemctl status mon-app        # le service tourne-t-il ?
curl -fsS http://localhost:8080/actuator/health
```

## Pièges courants

- Modifier un serveur à la main en production : il devient impossible à recréer.
- Un seul serveur sans plan de secours.
- Laisser des mots de passe dans l'historique du shell.

## À retenir

- La machine qui sert l'application.
- Jetable et recréable à l'identique.
- Surveillé en permanence.
