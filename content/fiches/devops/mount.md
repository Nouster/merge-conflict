---
mot: MOUNT
titre: "Montage"
niveau: 2
voir_aussi: [DIGEST, BRIDGE, MANIFEST]
docs:
  - titre: "Docker Docs – Montage"
    url: https://docs.docker.com/engine/storage/bind-mounts/
defis:
  - affirmation: "Écrire dans un dossier monté modifie la source."
    reponse: vrai
    explication: "Un **montage** rend un volume ou un dossier visible dans le conteneur."
    phrase: "Relie un stockage."
  - affirmation: "Un montage copie les fichiers dans le conteneur."
    reponse: faux
    explication: "Il masque le contenu que l'image avait à cet endroit."
    phrase: "Un montage n'est pas une copie : les écritures touchent la source."
---

## Définition

Un **montage** rend un volume ou un dossier visible dans le conteneur.

## Analogie

Brancher une clé USB.

## En pratique

```bash
docker run -v "$PWD":/app -w /app node:22 npm test
```

## Pièges courants

- Un montage n'est pas une copie : les écritures touchent la source.
- Il masque le contenu que l'image avait à cet endroit.

## À retenir

- Relie un stockage.
- Volume ou dossier.
