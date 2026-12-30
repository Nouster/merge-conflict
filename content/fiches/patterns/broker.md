---
mot: BROKER
titre: Broker (courtier)
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Broker (courtier)
  url: https://microservices.io/patterns/communication-style/messaging.html
defis:
- affirmation: Avec un broker, le producteur peut envoyer sans connaître le consommateur.
  reponse: vrai
  explication: Le broker découple producteurs et consommateurs.
  phrase: Le broker découple producteurs et consommateurs.
- affirmation: Un broker ne peut pas tomber en panne.
  reponse: faux
  explication: Le répliquer et surveiller sa disponibilité.
  phrase: 'Voir le broker comme infaillible : le répliquer et surveiller sa disponibilité.'
---

## Définition

Un broker est **un intermédiaire qui reçoit les messages et les achemine vers les consommateurs**. Les services n'ont plus besoin de se connaître ni d'être disponibles en même temps.

## Analogie

La poste garde et distribue le courrier sans que l'expéditeur attende le destinataire.

## En pratique

```text
producteur -> broker [file commandes]   # le message attend ici
broker -> consommateur A
broker -> consommateur B
```

## Pièges courants

- Voir le broker comme infaillible : le répliquer et surveiller sa disponibilité.
- Attendre une réponse immédiate : concevoir l'échange de façon asynchrone.

## À retenir

- Le broker découple producteurs et consommateurs.
- C'est un composant critique à surveiller.
