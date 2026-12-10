---
mot: FINALITE
titre: Finalité d'un traitement
niveau: 1
voir_aussi: [MINIMISER, CONSENTEMENT, RGPD]
docs:
  - titre: CNIL – Les grands principes
    url: https://www.cnil.fr/fr/passer-laction/les-grands-principes-de-la-protection-des-donnees
defis:
  - affirmation: "Une donnée collectée peut servir à tout ce que l'entreprise veut."
    reponse: faux
    explication: "Seulement au but annoncé."
    phrase: "Une donnée ne sert qu'au but annoncé."
  - affirmation: "La finalité fixe aussi la durée de conservation."
    reponse: vrai
    explication: "Le but atteint, la donnée part."
    phrase: "La finalité fixe aussi la durée de conservation."
---

## Définition

La **finalité** est le **but précis** pour lequel une donnée est collectée, annoncé à l'avance : livrer une commande, envoyer une lettre d'information. On ne peut pas réutiliser la donnée pour un autre but sans base légale. Elle fixe aussi la **durée** de conservation.

## Analogie

Une clé prêtée pour arroser les plantes ne sert pas à emprunter la voiture.

## En pratique

```sql
CREATE TABLE clients (
  id INTEGER PRIMARY KEY,
  adresse TEXT  -- finalité : livraison des commandes, rien d'autre
);
```

## Pièges courants

- Utiliser l'adresse de livraison pour une campagne de publicité postale sans accord.
- Annoncer un but flou comme « améliorer nos services ».

## À retenir

- Une donnée ne sert qu'au but annoncé.
- La finalité fixe aussi la durée de conservation.
