---
mot: ZERODAY
titre: Faille zero-day
niveau: 1
voir_aussi: [EXPLOIT, MISEAJOUR, FAILLE]
docs:
  - titre: ANSSI – Glossaire
    url: https://cyber.gouv.fr/glossaire
defis:
  - affirmation: "Une mise à jour immédiate protège d'une zero-day."
    reponse: faux
    explication: "Aucun correctif n'existe encore."
    phrase: "Contre une zero-day, aucun correctif n'existe encore."
  - affirmation: "Une zero-day devient une faille ordinaire dès que le correctif sort."
    reponse: vrai
    explication: "Il reste à l'installer."
    phrase: "Dès le correctif publié, il faut l'installer vite."
---

## Définition

Une faille **zero-day** est exploitée **avant** que l'éditeur ait publié un correctif : les défenseurs ont eu « zéro jour » pour se préparer. Seules les défenses générales (droits limités, cloisonnement, détection) limitent alors les dégâts.

## Analogie

Un passe-partout que le serrurier ne connaît pas encore : il ne peut pas changer les serrures.

## En pratique

```bash
# Le correctif publié, on vérifie la version installée
openssl version    # comparer avec la version corrigée annoncée par l'éditeur
```

## Pièges courants

- Croire qu'être à jour rend invulnérable.
- Baisser la garde une fois le correctif publié, sans l'installer.

## À retenir

- Contre une zero-day, aucun correctif n'existe encore.
- Dès le correctif publié, il faut l'installer vite.
