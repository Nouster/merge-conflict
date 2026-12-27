---
mot: GZIP
titre: "gzip"
niveau: 1
voir_aussi: [NODE, PLUGIN, TARGET]
docs:
  - titre: "Manuel GNU – gzip"
    url: https://www.gnu.org/software/gzip/manual/gzip.html
defis:
  - affirmation: "Une archive `.tar.gz` combine tar et gzip."
    reponse: vrai
    explication: "Il ne regroupe pas plusieurs fichiers."
    phrase: "Compresse un fichier."
  - affirmation: "`gzip` réunit à lui seul un dossier en un fichier."
    reponse: faux
    explication: "Compresser une image JPEG ne gagne presque rien."
    phrase: "`gzip` seul n'assemble pas un dossier : on le combine avec `tar`."
---

## Définition

**gzip** compresse un fichier pour le rendre plus léger. Il ne regroupe pas plusieurs fichiers.

## Analogie

Un sac sous vide pour un vêtement.

## En pratique

```bash
gzip -9 access.log   # produit access.log.gz
```

## Pièges courants

- `gzip` seul n'assemble pas un dossier : on le combine avec `tar`.
- Compresser une image JPEG ne gagne presque rien.

## À retenir

- Compresse un fichier.
- `.tar.gz` = tar puis gzip.
