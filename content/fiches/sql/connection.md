---
mot: CONNECTION
titre: CONNECTION
niveau: 1
voir_aussi: ["POOL", "DRIVER", "PORT"]
docs:
  - titre: "Documentation PostgreSQL – Connexions libpq"
    url: https://www.postgresql.org/docs/current/libpq-connect.html
defis:
  - affirmation: "Ouvrir une connexion ne coûte rien."
    reponse: faux
    explication: "Ouvrir une connexion prend du temps et des ressources."
    phrase: "Ouvrir une connexion pour chaque requête : c’est lent."
  - affirmation: "Une connexion laissée ouverte occupe des ressources côté serveur."
    reponse: vrai
    explication: "D’où l’intérêt de la refermer ou de la réutiliser via un pool."
    phrase: "Une connexion relie programme et serveur."
---

## Définition

Une **connexion** est le canal entre un programme et le serveur. Elle s’ouvre avec une adresse, un port, un utilisateur et un mot de passe.

## Analogie

Une ligne téléphonique : on la prend, on parle, puis on raccroche pour qu’un autre puisse appeler.

## En pratique

```text
postgresql://ada@localhost:5432/boutique
```

## Pièges courants

- Ouvrir une connexion pour chaque requête : c’est lent.
- Oublier de fermer les connexions : le serveur finit par en refuser de nouvelles.

## À retenir

- Une connexion relie programme et serveur.
- Ouvrir coûte, réutiliser ou fermer proprement.
- Un pool gère un ensemble de connexions réutilisables.
