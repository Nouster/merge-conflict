---
mot: LICENCE
titre: Licence
niveau: 1
voir_aussi: [README, DEPOT, HOTE, CLONE]
docs:
  - titre: Choose a License
    url: https://choosealicense.com/
defis:
  - affirmation: "Un dépôt public sans licence peut être réutilisé librement."
    reponse: faux
    explication: "Sans licence, personne n'a le droit de le réutiliser."
    phrase: "Publier du code sans licence : ce n'est pas du logiciel libre, même s'il est visible."
  - affirmation: "La licence MIT est très permissive."
    reponse: vrai
    explication: "On peut réutiliser le code en gardant la mention du droit d'auteur."
    phrase: "Pas de licence, pas de réutilisation."
---

## Définition

La **licence** est un fichier (`LICENSE`) qui dit **ce que les autres ont le droit de faire** de ton code : le copier, le modifier, le vendre. Sans elle, la réutilisation est interdite.

## Analogie

Le mode d'emploi d'un prêt : sans les règles, personne ne sait ce qu'il a le droit de faire.

## En pratique

```bash
# le fichier LICENSE reprend le texte complet de la licence choisie (par exemple MIT)
echo "MIT License - Copyright (c) 2026 Ada Lovelace" > LICENSE
git add LICENSE && git commit -m "Ajoute la licence"
```

## Pièges courants

- Publier du code sans licence : ce n'est pas du logiciel libre, même s'il est visible.
- Mélanger des licences incompatibles : la GPL impose des règles aux projets qui l'utilisent.

## À retenir

- MIT : permissive. GPL : partage obligatoire.
- Pas de licence, pas de réutilisation.
