---
mot: PORCELAINE
titre: Porcelaine
niveau: 3
voir_aussi: [PLUMBING, STATUS, COMMIT, SWITCH]
docs:
  - titre: Pro Git – Plomberie et porcelaine
    url: https://git-scm.com/book/fr/v2/Les-tripes-de-Git-Plomberie-et-porcelaine
defis:
  - affirmation: "La sortie d'une commande de porcelaine ne change jamais."
    reponse: faux
    explication: "Elle peut évoluer entre deux versions ; pour un script, on ajoute `--porcelain` ou on utilise la plomberie."
    phrase: "Lire la sortie de `git status` dans un script : elle peut changer ; `--porcelain` la fige."
  - affirmation: "`git commit` et `git status` sont des commandes de porcelaine."
    reponse: vrai
    explication: "Ce sont les commandes de tous les jours, conçues pour les humains."
    phrase: "`--porcelain` pour les scripts."
---

## Définition

La **porcelaine** désigne les **commandes de haut niveau** de Git (`commit`, `status`, `switch`) : confortables, faites pour les **humains**, et construites sur la **plomberie**.

## Analogie

La belle vaisselle de la maison : on s'en sert tous les jours, et la plomberie reste cachée.

## En pratique

```bash
git status --porcelain       # format stable, fait pour être lu par un script
git status --short           # format court, pour l'œil humain
```

## Pièges courants

- Lire la sortie de `git status` dans un script : elle peut changer ; `--porcelain` la fige.
- Croire que `--porcelain` est joli : c'est le format pour les programmes.

## À retenir

- Pour les humains.
- `--porcelain` pour les scripts.
