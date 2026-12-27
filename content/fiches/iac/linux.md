---
mot: LINUX
titre: Linux
niveau: 1
voir_aussi: [SSH, DAEMON, SUDO]
docs:
  - titre: Documentation du noyau Linux
    url: https://docs.kernel.org/
defis:
  - affirmation: "Linux et Ubuntu désignent exactement la même chose."
    reponse: faux
    explication: "Linux est le noyau ; Ubuntu est une distribution bâtie dessus."
    phrase: "Confondre noyau et distribution."
  - affirmation: "Linux est un noyau libre."
    reponse: vrai
    explication: "Son code source est publié sous licence GPL."
    phrase: "Linux est le noyau, la distribution ajoute le reste."
---

## Définition

**Linux** est un **noyau libre** : la partie du système qui pilote le matériel. Il fait tourner la plupart des serveurs gérés par l'IaC.

## Analogie

Le moteur, que différentes carrosseries (les distributions) habillent.

## En pratique

```bash
uname -r              # version du noyau
cat /etc/os-release   # distribution
```

## Pièges courants

- Confondre noyau et distribution.
- Ignorer que les noms de fichiers sont sensibles à la casse.

## À retenir

- Linux est le noyau, la distribution ajoute le reste.
- La distribution l'emballe.
