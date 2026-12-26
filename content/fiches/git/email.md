---
mot: "EMAIL"
titre: "user.email"
niveau: 1
voir_aussi: ["IDENTITE", "COMPTE", "AUTEUR"]
docs:
  - titre: "Documentation Git – user.email"
    url: https://git-scm.com/docs/git-config
defis:
  - affirmation: "Changer `user.email` modifie les anciens commits."
    reponse: faux
    explication: "Seuls les nouveaux commits l'utilisent."
    phrase: "Utiliser son adresse professionnelle dans un projet personnel."
  - affirmation: "Une adresse noreply peut cacher la vraie."
    reponse: vrai
    explication: "L'e-mail est inscrit dans le commit."
    phrase: "L'e-mail est inscrit dans le commit."
---

## Définition

**`user.email`** est l'**adresse enregistrée dans chaque commit** ; l'hébergeur s'en sert pour relier le commit à un compte.

## Analogie

L'adresse de l'expéditeur au dos d'une enveloppe.

## En pratique

```bash
git config --global user.email "ada@exemple.fr"
git config user.email
```

## Pièges courants

- Utiliser son adresse professionnelle dans un projet personnel.
- Croire que changer le réglage corrige les anciens commits.

## À retenir

- L'e-mail est inscrit dans le commit.
- Il peut être réglé par dépôt.
