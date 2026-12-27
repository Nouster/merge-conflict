---
mot: "FINGERPRINT"
titre: "Empreinte d'une clé"
niveau: 2
voir_aussi: [KEYS]
docs:
  - titre: "Documentation référence – Empreinte d'une clé"
    url: https://man.openbsd.org/ssh-keygen
defis:
  - affirmation: "L'empreinte est la clé privée."
    reponse: faux
    explication: "Elle n'en révèle rien."
    phrase: "Accepter un serveur inconnu sans comparer."
  - affirmation: "On la compare à la première connexion."
    reponse: vrai
    explication: "Elle identifie une clé."
    phrase: "Elle identifie une clé."
---

## Définition

L'**empreinte** est un **résumé court** qui identifie une clé.

## Analogie

Les derniers chiffres d'une carte pour la reconnaître.

## En pratique

```bash
ssh-keygen -lf ~/.ssh/id_ed25519.pub
```

## Pièges courants

- Accepter un serveur inconnu sans comparer.
- Ignorer l'alerte d'empreinte changée.

## À retenir

- Elle identifie une clé.
- La forge publie les siennes.
