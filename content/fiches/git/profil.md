---
mot: "PROFIL"
titre: "Page de profil"
niveau: 1
voir_aussi: ["COMPTE"]
docs:
  - titre: "Documentation GitLab – Page de profil"
    url: https://docs.gitlab.com/user/profile/
defis:
  - affirmation: "Le profil montre le contenu des dépôts privés."
    reponse: faux
    explication: "Leur contenu reste caché."
    phrase: "Exposer son adresse personnelle sur son profil."
  - affirmation: "Le graphique des contributions y apparaît."
    reponse: vrai
    explication: "Le profil présente les projets et l'activité."
    phrase: "Le profil présente les projets et l'activité."
---

## Définition

La **page de profil** est la page publique d'un utilisateur : **présentation, projets et activité**.

## Analogie

Une carte de visite qui montre aussi ce qu'on a fait récemment.

## En pratique

```bash
gh repo create ada --public --add-readme
gh api user
```

## Pièges courants

- Exposer son adresse personnelle sur son profil.
- Juger quelqu'un sur les seuls carrés verts.

## À retenir

- Le profil présente les projets et l'activité.
- Un README au nom du compte l'enrichit.
