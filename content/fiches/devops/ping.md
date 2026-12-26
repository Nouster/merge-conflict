---
mot: PING
titre: "ping"
niveau: 2
voir_aussi: [REVERT, STOP, DAEMON]
docs:
  - titre: "MDN – ping"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Latency
defis:
  - affirmation: "Un ping teste l'accès réseau à une machine."
    reponse: vrai
    explication: "**ping** vérifie qu'une machine répond sur le réseau et mesure le délai."
    phrase: "La machine répond-elle ?"
  - affirmation: "Un ping réussi prouve que le site fonctionne."
    reponse: faux
    explication: "Certains pare-feu ne répondent jamais."
    phrase: "Une réponse au ping ne prouve pas que le service web marche."
---

## Définition

**ping** vérifie qu'une machine répond sur le réseau et mesure le délai.

## Analogie

Toquer à la porte.

## En pratique

```bash
ping -c 3 example.com
```

## Pièges courants

- Une réponse au ping ne prouve pas que le service web marche.
- Certains pare-feu ne répondent jamais.

## À retenir

- La machine répond-elle ?
- Pas le service.
