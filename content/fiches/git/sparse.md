---
mot: SPARSE
titre: Sparse checkout
niveau: 2
voir_aussi: [CLONE, SHALLOW, CHEMIN, ARBRE]
docs:
  - titre: Documentation Git – git sparse-checkout
    url: https://git-scm.com/docs/git-sparse-checkout
defis:
  - affirmation: "Un sparse checkout supprime les autres dossiers de l'historique."
    reponse: faux
    explication: "L'historique reste entier ; seul l'arbre de travail est réduit."
    phrase: "Croire que les fichiers ont disparu : ils sont toujours dans l'historique."
  - affirmation: "`git sparse-checkout set` choisit les dossiers à afficher."
    reponse: vrai
    explication: "Les autres restent dans le dépôt, mais pas sur le disque."
    phrase: "Historique complet."
---

## Définition

Le **sparse checkout** ne remplit l'**arbre de travail** qu'avec **certains dossiers** : utile pour un gros dépôt dont on n'utilise qu'une partie. L'historique reste complet.

## Analogie

Ne déplier sur son bureau que le dossier dont on a besoin, en laissant le reste dans l'armoire.

## En pratique

```bash
git clone --filter=blob:none --sparse https://github.com/equipe/projet.git
cd projet
git sparse-checkout set src/api       # seul ce dossier apparaît sur le disque
```

## Pièges courants

- Croire que les fichiers ont disparu : ils sont toujours dans l'historique.
- Oublier de reconfigurer quand on change de sujet : on ne voit pas le dossier voulu.

## À retenir

- Arbre de travail réduit.
- Historique complet.
