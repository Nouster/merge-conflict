---
mot: ARCHIVE
titre: Archive
niveau: 1
voir_aussi: [JAR, LIVRABLE, ARTEFACT]
docs:
  - titre: Oracle – Packaging Programs in JAR Files
    url: https://docs.oracle.com/javase/tutorial/deployment/jar/index.html
defis:
  - affirmation: "Une archive contient toujours des fichiers compressés."
    reponse: faux
    explication: "Elle peut aussi les regrouper sans compresser."
    phrase: "Croire qu'une archive est forcément compressée : `.tar` seul ne l'est pas."
  - affirmation: "`.jar`, `.war` et `.zip` sont tous des archives."
    reponse: vrai
    explication: "Un seul fichier qui en contient beaucoup."
    phrase: "`.jar`, `.war` et `.zip` sont tous des archives."
---

## Définition

Une **archive** regroupe beaucoup de fichiers **en un seul**, souvent compressé. C'est la forme habituelle d'un livrable : on déplace un fichier plutôt qu'un dossier entier.

## Analogie

Un carton de déménagement : tout le contenu d'une étagère dans une seule boîte.

## En pratique

```bash
tar -czf site.tar.gz public/     # crée l'archive
tar -tzf site.tar.gz | head      # liste son contenu
```

## Pièges courants

- Croire qu'une archive est forcément compressée : `.tar` seul ne l'est pas.
- Décompresser une archive inconnue sans regarder son contenu d'abord.

## À retenir

- Une archive regroupe beaucoup de fichiers en un seul.
- `.jar`, `.war` et `.zip` sont tous des archives.
