---
mot: TAR
titre: "tar"
niveau: 1
voir_aussi: [GRADLE, MINOR, PATCH]
docs:
  - titre: "Manuel GNU – tar"
    url: https://www.gnu.org/software/tar/manual/
defis:
  - affirmation: "L'option `-z` compresse l'archive."
    reponse: vrai
    explication: "La compression est ajoutée par une option."
    phrase: "Regroupe des fichiers."
  - affirmation: "`tar` compresse toujours, sans option."
    reponse: faux
    explication: "Extraire une archive inconnue peut écraser des fichiers."
    phrase: "Sans `-z`, l'archive n'est pas compressée."
---

## Définition

**tar** regroupe plusieurs fichiers en une archive. La compression est ajoutée par une option.

## Analogie

La caisse où l'on range tout avant de l'expédier.

## En pratique

```bash
tar -czf app.tar.gz dist/   # archive compressée
tar -tzf app.tar.gz
```

## Pièges courants

- Sans `-z`, l'archive n'est pas compressée.
- Extraire une archive inconnue peut écraser des fichiers.

## À retenir

- Regroupe des fichiers.
- `-z` compresse.
