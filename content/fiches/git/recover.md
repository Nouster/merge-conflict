---
mot: "RECOVER"
titre: "Récupérer"
niveau: 3
voir_aussi: [REFLOG, FSCK]
docs:
  - titre: "Documentation Git – Récupérer"
    url: https://git-scm.com/docs/git-reflog
defis:
  - affirmation: "Après un reset, les commits sont effacés aussitôt."
    reponse: faux
    explication: "Ils restent dans la base."
    phrase: "Lancer un ménage avant d'avoir repêché."
  - affirmation: "`git fsck --lost-found` aide aussi."
    reponse: vrai
    explication: "Un commit reste récupérable un temps."
    phrase: "Un commit reste récupérable un temps."
---

## Définition

**Récupérer** un travail perdu passe par le **reflog** et une nouvelle branche.

## Analogie

Repêcher une clé avant que le courant l'emporte.

## En pratique

```bash
git reflog
git branch sauvetage a1b2c3d
```

## Pièges courants

- Lancer un ménage avant d'avoir repêché.
- Paniquer et recloner par-dessus.

## À retenir

- Un commit reste récupérable un temps.
- Une branche le protège.
