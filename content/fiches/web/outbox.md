---
mot: OUTBOX
titre: "Boîte d'envoi transactionnelle"
niveau: 3
voir_aussi: [DEDUP, TEMPORAL]
docs:
  - titre: "microservices.io – Transactional outbox"
    url: https://microservices.io/patterns/data/transactional-outbox.html
defis:
  - affirmation: "Publier avant le commit peut annoncer un événement qui n'a jamais été enregistré."
    reponse: vrai
    explication: "Si la transaction échoue, l'événement déjà publié reste sans donnée associée."
    phrase: "Publier sur le broker avant le commit : si la base échoue, un événement fantôme est déjà parti."
  - affirmation: "Un relais outbox publie chaque ligne exactement une fois, sans jamais de doublon."
    reponse: faux
    explication: "Le relais peut republier une ligne ; le consommateur doit donc dédupliquer."
    phrase: "Oublier que le relais doit tolérer les doublons : une ligne peut être publiée deux fois."
---

## Définition

Le pattern **outbox** écrit l'événement dans une table de la même base, dans la même **transaction** que la donnée métier. Un processus publie ensuite ces lignes.

## Analogie

Un bon de livraison posé sur le même bureau que la commande : on ne part que pour ce qui a été validé.

## En pratique

```javascript
await db.transaction(async (tx) => {
  await tx.insert(commandes).values(cmd);
  await tx.insert(outbox).values({ type: "commande.creee" });
});
```

## Pièges courants

- Publier sur le broker avant le commit : si la base échoue, un événement fantôme est déjà parti.
- Oublier que le relais doit tolérer les doublons : une ligne peut être publiée deux fois.

## À retenir

- Événement et donnée sont enregistrés dans une même transaction.
- Un relais lit la table et publie les lignes restantes.
