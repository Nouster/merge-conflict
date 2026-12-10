---
mot: MAILMAP
titre: .mailmap
niveau: 3
voir_aussi: [AUTEUR, CONFIG, LOG, HASH]
docs:
  - titre: Documentation Git – gitmailmap
    url: https://git-scm.com/docs/gitmailmap
defis:
  - affirmation: "Un `.mailmap` réécrit l'historique pour corriger les noms."
    reponse: faux
    explication: "Il ne change que l'affichage : l'historique reste intact."
    phrase: "Croire qu'il corrige les commits : seul l'affichage change."
  - affirmation: "Il regroupe plusieurs adresses d'une même personne."
    reponse: vrai
    explication: "`git shortlog` les compte ensemble."
    phrase: "Un fichier à la racine du dépôt."
---

## Définition

Le fichier **`.mailmap`** **rattache plusieurs noms ou adresses e-mail à une seule identité** pour l'affichage de `git log` et `git shortlog`. L'**historique n'est pas modifié**.

## Analogie

Une fiche de contact qui relie l'ancienne et la nouvelle adresse d'une même personne.

## En pratique

```bash
cat > .mailmap <<'TXT'
Ada Lovelace <ada@exemple.fr> <ada@ancien-employeur.com>
TXT
git shortlog -sne        # les deux adresses sont comptées pour une seule personne
```

## Pièges courants

- Croire qu'il corrige les commits : seul l'affichage change.
- Oublier de le versionner : chacun voit des résultats différents.

## À retenir

- Pour l'affichage uniquement.
- Un fichier à la racine du dépôt.
