---
mot: "HANDSHAKE"
titre: "Poignée de main"
niveau: 3
voir_aussi: [HAVE, WANT]
docs:
  - titre: "Documentation Git – Poignée de main"
    url: https://git-scm.com/docs/protocol-v2
defis:
  - affirmation: "Le handshake transfère les objets."
    reponse: faux
    explication: "Ils viennent après."
    phrase: "Accepter une clé d'hôte changée sans vérifier."
  - affirmation: "La trace le montre."
    reponse: vrai
    explication: "Il précède le transfert."
    phrase: "Il précède le transfert."
---

## Définition

Le **handshake** est l'**échange initial** où client et serveur conviennent des capacités.

## Analogie

Se présenter avant de parler affaires.

## En pratique

```bash
GIT_TRACE_PACKET=1 git ls-remote origin
```

## Pièges courants

- Accepter une clé d'hôte changée sans vérifier.
- Confondre échec réseau et échec d'authentification.

## À retenir

- Il précède le transfert.
- La version 2 réduit ce qui est annoncé.
