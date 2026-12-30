---
mot: CHECKSUM
titre: "Somme de contrôle"
niveau: 3
voir_aussi: [NODE, PLUGIN, TARGET]
docs:
  - titre: "Manuel GNU – Somme de contrôle"
    url: https://www.gnu.org/software/coreutils/manual/coreutils.html
defis:
  - affirmation: "Une somme de contrôle détecte un fichier modifié."
    reponse: vrai
    explication: "Une **somme de contrôle** est une empreinte qui permet de vérifier qu'un fichier est intact."
    phrase: "Vérifie l'intégrité."
  - affirmation: "MD5 suffit pour la sécurité d'un téléchargement."
    reponse: faux
    explication: "MD5 ne suffit plus pour la sécurité."
    phrase: "Une empreinte publiée au même endroit que le fichier ne protège pas d'un attaquant."
---

## Définition

Une **somme de contrôle** est une empreinte qui permet de vérifier qu'un fichier est intact.

## Analogie

Le scellé sur un colis.

## En pratique

```bash
sha256sum app.jar > app.jar.sha256
sha256sum -c app.jar.sha256
```

## Pièges courants

- Une empreinte publiée au même endroit que le fichier ne protège pas d'un attaquant.
- MD5 ne suffit plus pour la sécurité.

## À retenir

- Vérifie l'intégrité.
- SHA-256.
