---
mot: SERVERLESS
titre: Serverless
niveau: 2
voir_aussi: []
docs:
- titre: Documentation Serverless
  url: https://docs.aws.amazon.com/lambda/latest/dg/welcome.html
defis:
- affirmation: En serverless, l'état durable se conserve dans un service externe.
  reponse: vrai
  explication: Pas de serveur à administrer.
  phrase: Pas de serveur à administrer.
- affirmation: La mémoire d'une fonction est garantie d'un appel à l'autre.
  reponse: faux
  explication: Le stocker dans un service externe.
  phrase: 'Garder un état en mémoire entre deux appels : le stocker dans un service externe.'
---

## Définition

En serverless, **le fournisseur exécute le code à la demande et gère lui-même les serveurs**. On paie surtout à l'usage et la mise à l'échelle est automatique.

## Analogie

Prendre un taxi à la course plutôt que posséder et entretenir une voiture.

## En pratique

```python
def handler(event, context):
    name = event.get("name", "monde")
    # exécuté seulement quand un événement arrive
    return {"statusCode": 200, "body": f"Bonjour {name}"}
```

## Pièges courants

- Garder un état en mémoire entre deux appels : le stocker dans un service externe.
- Ignorer le démarrage à froid : prévoir une latence plus forte après une inactivité.

## À retenir

- Pas de serveur à administrer.
- Les fonctions doivent rester sans état.
