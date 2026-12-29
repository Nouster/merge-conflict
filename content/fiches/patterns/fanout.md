---
mot: FANOUT
titre: Fan-out
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Fan-out
  url: https://www.rabbitmq.com/tutorials/tutorial-three-java
defis:
- affirmation: Avec un fan-out, chaque file abonnée reçoit sa copie du message.
  reponse: vrai
  explication: Un message, plusieurs destinataires.
  phrase: Un message, plusieurs destinataires.
- affirmation: Avec un fan-out, un seul des abonnés reçoit le message.
  reponse: faux
  explication: Chaque file liée en reçoit une copie.
  phrase: 'Croire que les consommateurs se partagent le message : chaque file liée en reçoit une copie.'
---

## Définition

Le fan-out **diffuse un même message ou travail vers plusieurs destinataires**. Chaque service réagit de son côté sans que l'émetteur les connaisse.

## Analogie

Une annonce au haut-parleur entendue dans toutes les salles.

## En pratique

```text
producteur -> exchange fanout
  -> file facturation   # chaque file reçoit une copie
  -> file e-mail
  -> file statistiques
```

## Pièges courants

- Croire que les consommateurs se partagent le message : chaque file liée en reçoit une copie.
- Diffuser sans limite à des milliers de cibles : mesurer la charge et la maîtriser.

## À retenir

- Un message, plusieurs destinataires.
- L'émetteur reste découplé des abonnés.
