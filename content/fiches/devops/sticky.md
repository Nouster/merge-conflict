---
mot: STICKY
titre: "Session collante"
niveau: 3
voir_aussi: [HPA, SPOF, RESILIENCE]
docs:
  - titre: "Kubernetes – Session collante"
    url: https://kubernetes.io/docs/concepts/services-networking/service/
defis:
  - affirmation: "Une session collante répartit moins bien la charge."
    reponse: vrai
    explication: "Une session **sticky** renvoie un même utilisateur vers la même instance."
    phrase: "Même instance."
  - affirmation: "Une session collante survit à la perte de l'instance."
    reponse: faux
    explication: "La charge se répartit moins bien."
    phrase: "Elle ne protège pas la session : si l'instance tombe, elle est perdue."
---

## Définition

Une session **sticky** renvoie un même utilisateur vers la même instance.

## Analogie

Retourner toujours au même guichet.

## En pratique

```yaml
spec:
  sessionAffinity: ClientIP
```

## Pièges courants

- Elle ne protège pas la session : si l'instance tombe, elle est perdue.
- La charge se répartit moins bien.

## À retenir

- Même instance.
- Préférer un état partagé.
