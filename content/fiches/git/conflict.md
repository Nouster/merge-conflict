---
mot: CONFLICT
titre: Conflit de fusion
niveau: 1
voir_aussi: [MERGE, REBASE, DIFF]
docs:
  - titre: "Pro Git – Branches et fusions : les bases"
    url: https://git-scm.com/book/fr/v2/Les-branches-avec-Git-Branches-et-fusions%C2%A0%3A-les-bases
  - titre: Documentation Git – git merge
    url: https://git-scm.com/docs/git-merge
defis:
  - affirmation: "On peut commiter un fichier qui contient encore `<<<<<<<` : Git les retire tout seul."
    reponse: faux
    explication: "Les marqueurs restent dans le code, à retirer soi-même."
    phrase: "Commiter en laissant les marqueurs `<<<<<<<` dans le fichier."
  - affirmation: "`--abort` annule une fusion en conflit et revient en arrière."
    reponse: vrai
    explication: "On retrouve l'état d'avant la fusion."
    phrase: "`--abort` pour revenir en arrière."
---

## Définition

Un **conflit** survient quand deux branches ont modifié **les mêmes lignes** d'un fichier. Git ne peut pas choisir : il marque le fichier avec les deux versions et demande de trancher. On édite le fichier, on supprime les marqueurs, on l'ajoute à l'index et on termine la fusion.

## Analogie

Deux personnes ont corrigé la même phrase d'un document partagé, chacune à sa façon : quelqu'un doit relire et décider du texte final.

## En pratique

```bash
git merge feat/panier
# CONFLICT (content): Merge conflict in src/Panier.java
# Dans le fichier :
#   <<<<<<< HEAD
#   double tva = 0.2;
#   =======
#   double tva = TAUX_TVA;
#   >>>>>>> feat/panier
git add src/Panier.java          # après avoir choisi
git commit                       # termine la fusion
git merge --abort                # ou tout annuler
```

## Pièges courants

- Commiter en laissant les marqueurs `<<<<<<<` dans le fichier.
- Choisir « ma version » systématiquement sans comprendre l'autre.
- Laisser une branche diverger longtemps : les conflits grossissent.

## À retenir

- Mêmes lignes modifiées des deux côtés.
- Éditer, `git add`, puis terminer la fusion.
- `--abort` pour revenir en arrière.
