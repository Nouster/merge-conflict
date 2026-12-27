---
mot: "CONE"
titre: "Mode cone"
niveau: 3
voir_aussi: [SPARSE, WORKTREE]
docs:
  - titre: "Documentation Git – Mode cone"
    url: https://git-scm.com/docs/git-sparse-checkout
defis:
  - affirmation: "Le mode cone accepte n'importe quel motif."
    reponse: faux
    explication: "Seulement des dossiers."
    phrase: "Écrire des motifs de fichiers en mode cone."
  - affirmation: "C'est le mode par défaut."
    reponse: vrai
    explication: "On nomme des dossiers."
    phrase: "On nomme des dossiers."
---

## Définition

Le mode **cone** restreint le checkout partiel à des **dossiers entiers**, plus rapidement.

## Analogie

Choisir des rayons entiers plutôt que des livres.

## En pratique

```bash
git sparse-checkout set --cone src docs
```

## Pièges courants

- Écrire des motifs de fichiers en mode cone.
- Oublier que les fichiers de la racine restent.

## À retenir

- On nomme des dossiers.
- Il est plus rapide que les motifs libres.
