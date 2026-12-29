---
mot: UNION
titre: Fusion union
niveau: 2
voir_aussi: []
docs:
- titre: Documentation Fusion union
  url: https://git-scm.com/docs/gitattributes
defis:
- affirmation: Le pilote union garde les lignes ajoutées par les deux branches.
  reponse: vrai
  explication: Union convient aux listes qui s'allongent.
  phrase: Union convient aux listes qui s'allongent
- affirmation: Le pilote union est un bon choix pour fusionner du code source.
  reponse: faux
  explication: Les deux versions se suivent et le programme peut casser.
  phrase: 'Appliquer union à du code : les deux versions se suivent et le programme peut casser.'
---

## Définition

Le pilote union **résout un conflit en gardant les lignes des deux côtés**. Il évite les conflits répétés sur des fichiers où l'on ne fait qu'ajouter.

## Analogie

Deux listes de courses recopiées bout à bout sans rien discuter.

## En pratique

```bash
# déclarer le pilote pour un fichier
echo "CHANGELOG.md merge=union" >> .gitattributes
git add .gitattributes
git commit -m "Fusion union du journal"
```

## Pièges courants

- Appliquer union à du code : les deux versions se suivent et le programme peut casser.
- Compter sur l'ordre des lignes : Git ne le garantit pas.

## À retenir

- Union convient aux listes qui s'allongent
- Le résultat doit être relu
