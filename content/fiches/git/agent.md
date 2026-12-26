---
mot: "AGENT"
titre: "Agent SSH"
niveau: 2
voir_aussi: [KEYS, FINGERPRINT]
docs:
  - titre: "Documentation référence – Agent SSH"
    url: https://man.openbsd.org/ssh-agent
defis:
  - affirmation: "L'agent envoie la clé privée au serveur."
    reponse: faux
    explication: "Elle ne quitte pas ta machine."
    phrase: "Retirer la phrase secrète pour ne plus la taper."
  - affirmation: "La phrase secrète se tape une fois par session."
    reponse: vrai
    explication: "Il garde la clé en mémoire."
    phrase: "Il garde la clé en mémoire."
---

## Définition

L'**agent SSH** garde en mémoire la **clé déverrouillée** pour éviter de retaper la phrase secrète.

## Analogie

Le portier qui te reconnaît après la première fois.

## En pratique

```bash
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
```

## Pièges courants

- Retirer la phrase secrète pour ne plus la taper.
- Transférer son agent vers un serveur peu sûr.

## À retenir

- Il garde la clé en mémoire.
- `ssh-add` la lui confie.
