---
mot: LINUX
titre: "Linux"
niveau: 2
voir_aussi: [LABEL, SCHEDULE, USES]
docs:
  - titre: "www.kernel.org – Linux"
    url: https://www.kernel.org/doc/html/latest/
defis:
  - affirmation: "Ubuntu est une distribution basée sur Linux."
    reponse: vrai
    explication: "Une distribution l'entoure d'outils."
    phrase: "Le noyau des serveurs."
  - affirmation: "Linux et Ubuntu désignent exactement la même chose."
    reponse: faux
    explication: "Les noms de fichiers y distinguent majuscules et minuscules."
    phrase: "Linux n'est pas une distribution : Ubuntu et Debian en sont."
---

## Définition

**Linux** est un noyau libre qui fait tourner la plupart des serveurs. Une distribution l'entoure d'outils.

## Analogie

Le moteur que plusieurs carrossiers habillent.

## En pratique

```bash
uname -a    # version du noyau
cat /etc/os-release
```

## Pièges courants

- Linux n'est pas une distribution : Ubuntu et Debian en sont.
- Les noms de fichiers y distinguent majuscules et minuscules.

## À retenir

- Le noyau des serveurs.
- Sensible à la casse.
