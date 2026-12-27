---
mot: OPCODE
titre: "OPCODE : type de trame WebSocket"
niveau: 3
voir_aussi: [FRAME, DATAGRAM]
docs:
  - titre: "MDN – Écrire des serveurs WebSocket"
    url: https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API
defis:
  - affirmation: "Dans WebSocket, l'opcode 0x8 désigne une trame de fermeture."
    reponse: vrai
    explication: "0x8 est le code de fermeture, 0x1 texte et 0x2 binaire."
    phrase: "`0x8` ferme la connexion WebSocket."
  - affirmation: "Le navigateur expose l'opcode de chaque trame au code JavaScript."
    reponse: faux
    explication: "Le navigateur traite l'opcode lui-même ; le code ne reçoit que les données."
    phrase: "Vouloir lire l'opcode depuis le JavaScript : le navigateur le traite, on ne le voit que via `onmessage`."
---

## Définition

L'**opcode** est le champ de 4 bits de l'en-tête d'une trame WebSocket qui indique son type : `0x1` pour du texte, `0x2` pour du binaire, `0x8` pour une fermeture. Le navigateur le traite lui-même.

## Analogie

La case « type de colis » sur une enveloppe : elle dit si c'est une lettre, un paquet ou un recommandé.

## En pratique

```text
0x1  texte
0x2  binaire
0x8  fermeture
0x9  ping
0xA  pong
```

## Pièges courants

- Confondre opcode et code de fermeture : `0x8` ferme la connexion, le code d'erreur est un champ séparé.
- Vouloir lire l'opcode depuis le JavaScript : le navigateur le traite, on ne le voit que via `onmessage`.

## À retenir

- L'opcode dit le type de trame : texte, binaire ou contrôle.
- `0x8` ferme la connexion WebSocket.
