---
mot: TMP
titre: /tmp
niveau: 1
voir_aussi: [DOSSIER, CHMOD, FICHIER]
docs:
  - titre: Hiérarchie des fichiers Linux (FHS) – /tmp
    url: https://refspecs.linuxfoundation.org/FHS_3.0/fhs/ch03s18.html
defis:
  - affirmation: "Les fichiers placés dans /tmp sont conservés pour toujours."
    reponse: faux
    explication: "Le système peut les supprimer, par exemple au redémarrage."
    phrase: "Garder des données importantes dans `/tmp` : elles peuvent disparaître."
  - affirmation: "Plusieurs utilisateurs peuvent écrire dans /tmp."
    reponse: vrai
    explication: "C'est un dossier partagé."
    phrase: "`/tmp` est un dossier temporaire et partagé."
---

## Définition

**`/tmp`** est le dossier des **fichiers temporaires** sous Linux : un espace partagé, qui **peut être vidé** à tout moment.

## Analogie

Le tableau blanc d'une salle de réunion : pratique, mais on l'efface.

## En pratique

```bash
f=$(mktemp)           # crée un fichier unique dans /tmp
echo ok > "$f"
rm "$f"
```

## Pièges courants

- Garder des données importantes dans `/tmp` : elles peuvent disparaître.
- Utiliser un nom fixe et prévisible : préférer `mktemp`.

## À retenir

- `/tmp` est un dossier temporaire et partagé.
- On y met seulement du jetable.
