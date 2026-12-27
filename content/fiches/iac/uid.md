---
mot: UID
titre: UID
niveau: 2
voir_aussi: [BECOME, FICHIER]
docs:
  - titre: Manuel Linux – credentials(7)
    url: https://man7.org/linux/man-pages/man7/credentials.7.html
defis:
  - affirmation: "L'UID de root vaut 1."
    reponse: faux
    explication: "Il vaut 0."
    phrase: "Croire que root porte le numéro 1 : c'est 0."
  - affirmation: "Linux vérifie les droits à partir de l'UID."
    reponse: vrai
    explication: "Le nom n'est qu'une étiquette pour les humains."
    phrase: "Le noyau raisonne en numéros."
---

## Définition

L'**UID** est le **numéro qui identifie un utilisateur** sous Linux. Le noyau s'en sert pour vérifier les droits ; celui de `root` est 0.

## Analogie

Le numéro d'un badge : la porte lit le numéro, pas le prénom.

## En pratique

```yaml
- ansible.builtin.user:
    name: deploy
    uid: 1500   # même numéro sur chaque machine
```

## Pièges courants

- Croire que root porte le numéro 1 : c'est 0.
- Réutiliser l'UID d'un compte supprimé, qui hérite de ses fichiers.

## À retenir

- Le noyau raisonne en numéros.
- Root : 0.
