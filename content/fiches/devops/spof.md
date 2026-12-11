---
mot: SPOF
titre: SPOF (point unique de panne)
niveau: 3
voir_aussi: [REPLIQUE, FAILOVER, RESILIENCE]
docs:
  - titre: AWS Well-Architected – Reliability pillar
    url: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html
defis:
  - affirmation: "Ajouter des serveurs d'appli supprime tous les SPOF."
    reponse: faux
    explication: "La base, le DNS ou un certificat peuvent en rester."
    phrase: "La base, le DNS ou un certificat peuvent en rester."
  - affirmation: "Une base unique sans copie est un SPOF."
    reponse: vrai
    explication: "Si elle tombe, tout tombe."
    phrase: "Une base unique sans copie est un SPOF."
---

## Définition

Un **SPOF** (Single Point Of Failure) est un **élément unique** dont la panne **arrête tout** le système : une seule base, un seul répartiteur, un seul certificat, une seule personne qui sait.

## Analogie

Le seul pont pour entrer dans une ville : s'il est fermé, plus personne n'entre.

## En pratique

```bash
# chercher les SPOF : combien de répliques pour chaque Deployment ?
kubectl get deploy -A -o custom-columns=NOM:.metadata.name,REPLIQUES:.spec.replicas
```

## Pièges courants

- Oublier les SPOF humains : une seule personne connaît la prod.
- Doubler les serveurs mais garder un seul répartiteur.

## À retenir

- Une base unique sans copie est un SPOF.
- La base, le DNS ou un certificat peuvent en rester.
