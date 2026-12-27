---
mot: PROTOCOL
titre: Protocole
niveau: 1
voir_aussi: [MESSAGE, PING, FTP]
docs:
  - titre: "MDN – Glossaire : Protocole"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Protocol
defis:
  - affirmation: "Plusieurs logiciels différents peuvent implémenter le même protocole."
    reponse: vrai
    explication: "Un protocole est une règle écrite ; chaque logiciel peut la suivre à sa façon."
    phrase: "Confondre protocole et logiciel : un protocole est une règle écrite, plusieurs logiciels peuvent l'implémenter."
  - affirmation: "Un protocole impose toujours le même port à chaque service."
    reponse: faux
    explication: "Le port n'est pas dicté par le protocole : HTTP tourne souvent sur 80, mais peut en utiliser un autre."
    phrase: "Croire qu'un protocole impose toujours le même port : HTTP tourne souvent sur 80, mais peut utiliser un autre port."
---

## Définition

Un **protocole** est un ensemble de règles qui fixent le format et l'ordre des messages échangés entre deux machines. HTTP, FTP ou TCP en sont des exemples.

## Analogie

Une règle de politesse au téléphone : qui parle en premier, comment on dit bonjour et au revoir.

## En pratique

```text
Client  → Serveur : GET /index.html
Serveur → Client  : 200 OK
```

## Pièges courants

- Confondre protocole et logiciel : un protocole est une règle écrite, plusieurs logiciels peuvent l'implémenter.
- Croire qu'un protocole impose toujours le même port : HTTP tourne souvent sur 80, mais peut utiliser un autre port.

## À retenir

- Un protocole définit les règles d'échange.
- Plusieurs logiciels peuvent implémenter le même protocole.
