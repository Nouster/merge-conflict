---
mot: PULL
titre: "Consommation en mode pull"
niveau: 3
voir_aussi: [KAFKA, CELERY]
docs:
  - titre: "Apache Kafka – API consommateur"
    url: https://kafka.apache.org/documentation/#consumerapi
defis:
  - affirmation: "En pull, c'est le consommateur qui règle son débit."
    reponse: vrai
    explication: "Il ne reçoit que ce qu'il demande, donc il ne se noie pas."
    phrase: "Croire que le broker décide seul du débit : en pull, c'est le consommateur qui règle le sien."
  - affirmation: "En push, c'est le consommateur qui demande les messages."
    reponse: faux
    explication: "En push, le broker envoie les messages sans attendre de demande."
    phrase: "Confondre pull et push : en push, le broker envoie les messages dès qu'il les a."
---

## Définition

En mode **pull**, le consommateur demande lui-même les messages, à son rythme. Le broker ne lui en envoie pas plus qu'il ne peut traiter.

## Analogie

Un guichet qui appelle le client suivant quand il est prêt, plutôt qu'une file qui le pousse vers l'avant.

## En pratique

```javascript
async function boucle(consommateur) {
  while (true) {
    const messages = await consommateur.poll(100);
    for (const m of messages) traiter(m);
  }
}
```

## Pièges courants

- Croire que le broker décide seul du débit : en pull, c'est le consommateur qui règle le sien.
- Confondre pull et push : en push, le broker envoie les messages dès qu'il les a.

## À retenir

- Le consommateur demande les messages quand il est prêt.
- En push, le broker envoie les messages sans attendre de demande.
