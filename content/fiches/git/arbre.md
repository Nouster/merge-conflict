---
mot: ARBRE
titre: Arbre de travail
niveau: 1
voir_aussi: [INDEX, TRACKED, UNTRACKED, DOTGIT]
docs:
  - titre: Pro Git – Les trois états
    url: https://git-scm.com/book/fr/v2/Démarrage-rapide-Rudiments-de-Git
defis:
  - affirmation: "Modifier un fichier le met automatiquement dans l'historique."
    reponse: faux
    explication: "Il reste dans l'arbre de travail tant qu'on ne l'a pas ajouté puis validé."
    phrase: "Croire qu'un changement non validé est sauvegardé : il n'est que sur le disque."
  - affirmation: "L'arbre de travail contient la version actuelle des fichiers, celle qu'on édite."
    reponse: vrai
    explication: "L'historique est dans `.git`."
    phrase: "Trois endroits : arbre, index, historique."
---

## Définition

L'**arbre de travail** (*working tree*) est l'ensemble des **fichiers tels qu'on les voit sur le disque**, ceux qu'on modifie. Il se distingue de l'**index** et de l'**historique**.

## Analogie

Le plan de travail : on y manipule les ingrédients avant de ranger quoi que ce soit.

## En pratique

```bash
echo "titre" > index.html     # on modifie l'arbre de travail
git status                    # « Changes not staged for commit »
git add index.html            # passe dans l'index
```

## Pièges courants

- Croire qu'un changement non validé est sauvegardé : il n'est que sur le disque.
- Écraser un fichier modifié par un `restore` : le changement est perdu.

## À retenir

- Trois endroits : arbre, index, historique.
- Le travail non validé n'est pas protégé.
