---
mot: TTL
titre: "TTL (Time To Live)"
niveau: 3
voir_aussi: [SERVE, METADATA]
docs:
  - titre: "Redis – TTL"
    url: https://redis.io/docs/latest/commands/ttl/
  - titre: "Kubernetes – TTL after finished"
    url: https://kubernetes.io/docs/concepts/workloads/controllers/ttlafterfinished/
defis:
  - affirmation: "Un TTL fixe la durée après laquelle une donnée expire."
    reponse: vrai
    explication: "Passé le délai, elle disparaît."
    phrase: "Le TTL est **la durée de vie accordée à une donnée avant son expiration**."
  - affirmation: "Changer de modèle efface de lui-même les prédictions en cache."
    reponse: faux
    explication: "La clé doit porter la version."
    phrase: "Garder les anciennes prédictions après un nouveau modèle : mettre la version dans la clé."
---

## Définition

Le TTL est **la durée de vie accordée à une donnée avant son expiration**. Il borne l'âge d'un cache et nettoie les ressources oubliées.

## Analogie

La date limite sur un yaourt : après, on jette sans discuter.

## En pratique

```python
import time

cache = {}

def mettre(cle, valeur, ttl):
    cache[cle] = (valeur, time.monotonic() + ttl)  # échéance

def lire(cle):
    valeur, fin = cache.get(cle, (None, 0))
    return valeur if time.monotonic() < fin else None

mettre("pred:42", 0.83, ttl=60)
print(lire("pred:42"))
```

## Pièges courants

- Garder les anciennes prédictions après un nouveau modèle : mettre la version dans la clé.
- Faire expirer toutes les clés au même instant : ajouter un peu d'aléa au délai.

## À retenir

- Une durée, puis l'expiration.
- Fraîcheur contre coût de recalcul.
