---
mot: SSM
titre: AWS Systems Manager
niveau: 3
voir_aussi: [SSH, IAM, CLOUD, AGENT]
docs:
  - titre: Documentation AWS Systems Manager
    url: https://docs.aws.amazon.com/systems-manager/latest/userguide/what-is-systems-manager.html
defis:
  - affirmation: "Session Manager exige d'ouvrir le port 22."
    reponse: faux
    explication: "La session passe par l'agent, sans port entrant."
    phrase: "Laisser le port 22 ouvert alors que Session Manager s'en passe."
  - affirmation: "Parameter Store permet de garder des paramètres, y compris chiffrés."
    reponse: vrai
    explication: "Le type `SecureString` chiffre la valeur."
    phrase: "SSM garde aussi des paramètres."
---

## Définition

**SSM** (Systems Manager) est le service AWS pour **administrer les instances** (sessions, commandes) et **ranger des paramètres**.

## Analogie

Une télécommande et un tiroir à réglages pour tout le parc.

## En pratique

```bash
aws ssm start-session --target i-0abc123
aws ssm get-parameter --name /app/url
```

## Pièges courants

- Laisser le port 22 ouvert alors que Session Manager s'en passe.
- Oublier le rôle IAM de l'instance : elle n'apparaît pas dans SSM.

## À retenir

- SSM garde aussi des paramètres.
- Parameter Store pour la configuration.
