---
mot: PUBLISH
titre: "PUBLISH : diffuser à un canal"
niveau: 3
voir_aussi: [CHANNEL, PUBSUB]
docs:
  - titre: "Redis – documentation officielle"
    url: https://redis.io/docs/
defis:
  - affirmation: "Publier un message ne stocke rien pour les abonnés absents."
    reponse: vrai
    explication: "Le pub/sub de Redis ne garde pas les messages : ils sont perdus pour les absents."
    phrase: "Publier envoie à ceux qui écoutent à l'instant même."
  - affirmation: "PUBLISH renvoie une confirmation que chaque abonné a lu le message."
    reponse: faux
    explication: "La commande renvoie seulement le nombre de clients qui l'ont reçu."
    phrase: "Attendre une confirmation de lecture : PUBLISH répond seulement par le nombre de destinataires."
---

## Définition

**Publier** (PUBLISH) envoie un message sur un canal : tous les abonnés connectés le reçoivent aussitôt. L'émetteur n'attend ni réponse ni accusé de lecture.

## Analogie

Une annonce dans le haut-parleur d'une gare : tous ceux présents entendent, sans que l'annonceur sache qui écoute.

## En pratique

```bash
redis-cli PUBLISH news "bonjour"
# renvoie le nombre de clients qui ont reçu le message
```

## Pièges courants

- Croire qu'un abonné arrivé après la publication recevra le message : il ne reçoit que ce qui est publié pendant qu'il écoute.
- Attendre une confirmation de lecture : PUBLISH répond seulement par le nombre de destinataires.

## À retenir

- Publier envoie à ceux qui écoutent à l'instant même.
- Le retour de PUBLISH est un nombre de destinataires, pas une preuve de lecture.
