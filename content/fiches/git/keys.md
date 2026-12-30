---
mot: "KEYS"
titre: "Clés d'un compte"
niveau: 2
voir_aussi: [AGENT, FINGERPRINT]
docs:
  - titre: "Documentation GitHub – Clés d'un compte"
    url: https://docs.github.com/en/authentication/connecting-to-github-with-ssh
defis:
  - affirmation: "On colle sa clé privée dans les réglages GitHub."
    reponse: faux
    explication: "C'est la clé publique."
    phrase: "Envoyer la clé privée à la place de la clé publique."
  - affirmation: "Un compte peut avoir plusieurs clés."
    reponse: vrai
    explication: "Seule la clé publique se partage."
    phrase: "Seule la clé publique se partage."
---

## Définition

Les **clés** SSH et GPG d'un compte servent à **s'identifier** et à **signer**.

## Analogie

Un trousseau accroché à son compte.

## En pratique

```bash
gh ssh-key list
gh ssh-key add ~/.ssh/id_ed25519.pub
```

## Pièges courants

- Envoyer la clé privée à la place de la clé publique.
- Laisser la clé d'un ancien ordinateur.

## À retenir

- Seule la clé publique se partage.
- On retire les clés inutilisées.
