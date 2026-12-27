---
mot: "WANT"
titre: "Négociation « want »"
niveau: 3
voir_aussi: [HAVE, HANDSHAKE]
docs:
  - titre: "Documentation Git – Négociation « want »"
    url: https://git-scm.com/docs/protocol-common
defis:
  - affirmation: "`want` annonce ce que le client possède."
    reponse: faux
    explication: "C'est le rôle de `have`."
    phrase: "Croire que tout le dépôt est toujours envoyé."
  - affirmation: "La trace montre ces lignes."
    reponse: vrai
    explication: "Le client demande des pointes."
    phrase: "Le client demande des pointes."
---

## Définition

**`want`** est la ligne par laquelle le client **demande des objets**.

## Analogie

La liste de courses tendue au comptoir.

## En pratique

```bash
GIT_TRACE_PACKET=1 git fetch
```

## Pièges courants

- Croire que tout le dépôt est toujours envoyé.
- Confondre avec `have`.

## À retenir

- Le client demande des pointes.
- Le serveur complète avec les ancêtres manquants.
