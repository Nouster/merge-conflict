---
mot: ANNOTE
titre: Tag annoté
niveau: 3
voir_aussi: [TAG, SIGNATURE, MESSAGE, AUTEUR]
docs:
  - titre: Documentation Git – git tag
    url: https://git-scm.com/docs/git-tag
defis:
  - affirmation: "Un tag annoté et un tag léger sont identiques."
    reponse: faux
    explication: "L'annoté est un objet complet (auteur, date, message), le léger n'est qu'un pointeur."
    phrase: "Utiliser un tag léger pour une release : aucune information sur qui l'a posée ni pourquoi."
  - affirmation: "`git describe` s'appuie sur les tags annotés."
    reponse: vrai
    explication: "Les tags légers sont ignorés sans `--tags`."
    phrase: "À préférer pour les versions."
---

## Définition

Un **tag annoté** est un **objet à part entière** : auteur, date, message, et possibilité de le **signer**. On le crée avec `git tag -a`. Il convient aux **versions publiées**, contrairement au tag léger, simple pointeur.

## Analogie

Un certificat de livraison signé, plutôt qu'un simple post-it collé sur le colis.

## En pratique

```bash
git tag -a v1.4.0 -m "Version 1.4.0"      # annoté
git tag essai                             # léger
git show v1.4.0                            # affiche l'auteur, la date et le message
```

## Pièges courants

- Utiliser un tag léger pour une release : aucune information sur qui l'a posée ni pourquoi.
- Oublier de le pousser : `git push --tags` ou `git push origin v1.4.0`.

## À retenir

- Objet complet, signable.
- À préférer pour les versions.
