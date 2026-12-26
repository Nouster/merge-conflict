---
mot: SSL
titre: "SSL"
niveau: 1
voir_aussi: [PROXY, STOP, DNS]
docs:
  - titre: "MDN – SSL"
    url: https://developer.mozilla.org/en-US/docs/Glossary/SSL
defis:
  - affirmation: "SSL a été remplacé par TLS."
    reponse: vrai
    explication: "Le nom reste dans l'usage."
    phrase: "Remplacé par TLS."
  - affirmation: "Il faut activer SSL 3.0 pour un serveur récent."
    reponse: faux
    explication: "Un « certificat SSL » sert en réalité à TLS."
    phrase: "Il ne faut plus activer SSL : ses failles sont connues."
---

## Définition

**SSL** est l'ancien protocole de chiffrement du web, remplacé par TLS. Le nom reste dans l'usage.

## Analogie

L'ancien nom d'une rue que tout le monde emploie encore.

## En pratique

```text
SSL 3.0 : abandonné, utiliser TLS 1.2 ou plus
```

## Pièges courants

- Il ne faut plus activer SSL : ses failles sont connues.
- Un « certificat SSL » sert en réalité à TLS.

## À retenir

- Remplacé par TLS.
- Désactivé sur les serveurs récents.
