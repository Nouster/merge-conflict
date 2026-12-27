---
mot: CHECKSUM
titre: "Checksum (somme de contrôle)"
niveau: 3
voir_aussi: [HASH, INTEGRITY, SRI, SIGNATURE]
docs:
  - titre: "NIST – Checksum"
    url: https://csrc.nist.gov/glossary/term/checksum
defis:
  - affirmation: "Une somme de contrôle publiée à côté du fichier prouve son auteur."
    reponse: faux
    explication: "Qui remplace le fichier peut remplacer la somme."
    phrase: "Une somme de contrôle n'identifie pas l'auteur."
  - affirmation: "Une somme de contrôle détecte un fichier abîmé."
    reponse: vrai
    explication: "La valeur recalculée diffère."
    phrase: "Un checksum détecte les changements."
---

## Définition

Une **checksum** est une **valeur calculée à partir d'un contenu** pour vérifier qu'il n'a **pas changé**. Avec une fonction comme SHA-256, la moindre modification se voit.

## Analogie

Compter les pièces d'un puzzle avant et après le prêt.

## En pratique

```bash
sha256sum app.iso > app.iso.sha256
sha256sum -c app.iso.sha256        # app.iso: OK
```

## Pièges courants

- Utiliser CRC32 ou MD5 face à un attaquant.
- Récupérer le fichier et sa somme au même endroit non fiable.

## À retenir

- Une somme de contrôle n'identifie pas l'auteur.
- Un checksum détecte les changements.
- Vérifie que le contenu n'a pas changé.
