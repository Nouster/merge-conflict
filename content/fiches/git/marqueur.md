---
mot: MARQUEUR
titre: Marqueur de conflit
niveau: 2
voir_aussi: [CONFLIT, MERGE, OURS, THEIRS]
docs:
  - titre: "Pro Git – Fusions : conflits"
    url: https://git-scm.com/book/fr/v2/Les-branches-avec-Git-Branches-et-fusions-de-base
defis:
  - affirmation: "Git résout lui-même les marqueurs de conflit à la fin."
    reponse: faux
    explication: "Il faut les retirer à la main : il ne choisit pas."
    phrase: "Valider avec des marqueurs oubliés : le code ne compile plus."
  - affirmation: "Les marqueurs `<<<<<<<`, `=======` et `>>>>>>>` entourent les deux versions."
    reponse: vrai
    explication: "Entre `<<<<<<<` et `=======` : la tienne ; ensuite, celle de l'autre."
    phrase: "`grep` pour s'assurer qu'il n'en reste pas."
---

## Définition

Les **marqueurs de conflit** sont les lignes `<<<<<<<`, `=======` et `>>>>>>>` que Git écrit dans un fichier **pour montrer les deux versions en désaccord**. Il faut les **supprimer** après avoir choisi le résultat.

## Analogie

Les ratures d'un texte relu à deux : deux propositions pour le même paragraphe, à toi de trancher.

## En pratique

```bash
cat app.js
# <<<<<<< HEAD
# const titre = "Accueil";
# =======
# const titre = "Bienvenue";
# >>>>>>> idee
grep -rn '<<<<<<<' .       # vérifier qu'il n'en reste aucun avant de valider
```

## Pièges courants

- Valider avec des marqueurs oubliés : le code ne compile plus.
- Supprimer les lignes de marqueurs sans choisir une version : le fichier perd du contenu.

## À retenir

- Trois lignes à retirer à la main.
- `grep` pour s'assurer qu'il n'en reste pas.
