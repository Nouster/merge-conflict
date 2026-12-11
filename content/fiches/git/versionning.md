---
mot: VERSIONNING
titre: Versionning
niveau: 1
voir_aussi: [COMMIT, DEPOT, SNAPSHOT, BRANCHE]
docs:
  - titre: Pro Git – À propos de la gestion de version
    url: https://git-scm.com/book/fr/v2/Démarrage-rapide-À-propos-de-la-gestion-de-version
defis:
  - affirmation: "Le versionning se limite à garder des copies `projet_v2.zip`."
    reponse: faux
    explication: "Il enregistre chaque changement avec son auteur, sa date et son pourquoi, et permet de revenir en arrière."
    phrase: "Archiver à la main `projet_final_v3_ok.zip` : aucun lien entre les versions, aucune trace du pourquoi."
  - affirmation: "Un outil de versionning permet de travailler à plusieurs sans s'écraser."
    reponse: vrai
    explication: "Chacun avance sur sa branche, puis on fusionne."
    phrase: "Historique + retour arrière + travail à plusieurs."
---

## Définition

Le **versionning** (gestion de versions) consiste à **conserver l'historique de chaque changement** d'un projet : qui, quand, pourquoi. Il permet de **revenir en arrière** et de **travailler à plusieurs**.

## Analogie

Un cahier de laboratoire daté : on voit chaque essai, et on peut reprendre n'importe lequel.

## En pratique

```bash
git init projet            # démarre le suivi
cd projet && echo "v1" > notes.txt
git add notes.txt && git commit -m "Première version"
git log --oneline          # l'historique est là
```

## Pièges courants

- Archiver à la main `projet_final_v3_ok.zip` : aucun lien entre les versions, aucune trace du pourquoi.
- Croire que Git est le seul outil : d'autres existent, mais Git est devenu le standard.

## À retenir

- Historique + retour arrière + travail à plusieurs.
- Chaque commit est un point de retour.
