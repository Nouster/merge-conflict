---
mot: ACCESS
titre: Access key (AWS)
niveau: 1
voir_aussi: [IAM, SECRET]
docs:
  - titre: Documentation d'AWS – Clés d'accès
    url: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_access-keys.html
defis:
  - affirmation: "L'identifiant de clé d'accès suffit seul à signer des requêtes."
    reponse: faux
    explication: "Il faut aussi la clé secrète."
    phrase: "Confondre l'identifiant et la clé secrète : les deux vont ensemble."
  - affirmation: "Une access key se compose d'un identifiant et d'une clé secrète."
    reponse: vrai
    explication: "L'ensemble authentifie les appels à l'API."
    phrase: "Une paire : identifiant et secret."
---

## Définition

Une **access key** est une **paire d'identifiants** AWS (ID et clé secrète) pour appeler l'API depuis un programme.

## Analogie

Un badge et son code : l'un sans l'autre n'ouvre rien.

## En pratique

```bash
export AWS_ACCESS_KEY_ID="AKIAIOSFODNN7EXAMPLE"
export AWS_SECRET_ACCESS_KEY="..."
aws sts get-caller-identity
```

## Pièges courants

- Confondre l'identifiant et la clé secrète : les deux vont ensemble.
- Garder des années la même clé sans la renouveler.

## À retenir

- Une paire : identifiant et secret.
- Jamais dans Git.
