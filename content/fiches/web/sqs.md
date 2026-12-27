---
mot: SQS
titre: "SQS : file de messages AWS"
niveau: 3
voir_aussi: [DLQ, REPLAY]
docs:
  - titre: "AWS – Amazon SQS"
    url: https://aws.amazon.com/sqs/
defis:
  - affirmation: "Dans SQS, un message non supprimé peut être relu après un délai de visibilité."
    reponse: vrai
    explication: "Le message redevient visible quand son délai de visibilité expire."
    phrase: "Un message non supprimé reste visible après un délai, pour être relu."
  - affirmation: "Une file SQS standard garantit exactement une livraison par message."
    reponse: faux
    explication: "La file standard livre au moins une fois, donc parfois en double."
    phrase: "Supposer que chaque message arrive une seule fois : une file standard peut le livrer deux fois."
---

## Définition

**SQS** (Simple Queue Service) est une file de messages gérée par AWS : un producteur dépose un message, un consommateur le lit puis le supprime. En file standard, la livraison est au moins une fois, et l'ordre n'est pas garanti.

## Analogie

Un bac de courrier à traiter : chacun prend une lettre, la traite, puis la retire du bac.

## En pratique

```bash
aws sqs send-message --queue-url "$URL" --message-body '{"id":42}'
aws sqs receive-message --queue-url "$URL"
```

## Pièges courants

- Supposer que chaque message arrive une seule fois : une file standard peut le livrer deux fois.
- Oublier de supprimer le message après traitement : il réapparaît après le délai de visibilité.

## À retenir

- SQS découple producteur et consommateur par une file.
- Un message non supprimé reste visible après un délai, pour être relu.
