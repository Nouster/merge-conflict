---
mot: DATAGRAM
titre: "DATAGRAM : message non fiable sur WebTransport"
niveau: 3
voir_aussi: [UDP, FRAME]
docs:
  - titre: "MDN – WebTransport API"
    url: https://developer.mozilla.org/en-US/docs/Web/API/WebTransport_API
defis:
  - affirmation: "Sur WebTransport, les datagrammes ne garantissent ni l'arrivée ni l'ordre."
    reponse: vrai
    explication: "Le datagramme ressemble à UDP ; les flux, eux, sont fiables."
    phrase: "Un datagramme est non fiable et sans ordre, comme UDP."
  - affirmation: "Un datagramme WebTransport est renvoyé automatiquement s'il est perdu."
    reponse: faux
    explication: "Aucune reprise n'est faite : une perte reste une perte."
    phrase: "Supposer qu'un datagramme arrive forcément : il peut être perdu sans signal."
---

## Définition

Un **datagramme** est un message isolé, sans accusé de réception ni ordre garanti, envoyé sur WebTransport. Il ressemble à UDP, alors que les flux WebTransport restent fiables et ordonnés.

## Analogie

Une carte postale : elle part sans recommandé, à côté d'une lettre suivie.

## En pratique

```javascript
async function envoyer(transport) {
  const writer = transport.datagrams.writable.getWriter();
  await writer.write(new TextEncoder().encode('pos:4,7'));
}
```

## Pièges courants

- Envoyer un fichier entier en datagramme : au-delà de la taille maximale, il faut un flux.
- Supposer qu'un datagramme arrive forcément : il peut être perdu sans signal.

## À retenir

- Un datagramme est non fiable et sans ordre, comme UDP.
- Les flux WebTransport restent fiables et ordonnés.
