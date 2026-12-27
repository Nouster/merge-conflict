---
mot: STATIC
titre: "Site statique"
niveau: 1
voir_aussi: [HOST, PORT, SSL]
docs:
  - titre: "MDN – Site statique"
    url: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting
defis:
  - affirmation: "Un site statique peut utiliser du JavaScript."
    reponse: vrai
    explication: "Le serveur ne calcule rien à la demande."
    phrase: "Fichiers prêts."
  - affirmation: "Un secret placé dans un site statique reste caché."
    reponse: faux
    explication: "Un secret dans ces fichiers est public."
    phrase: "Statique ne veut pas dire sans JavaScript : le navigateur peut tout animer."
---

## Définition

Un site **statique** sert des fichiers déjà prêts. Le serveur ne calcule rien à la demande.

## Analogie

Un prospectus imprimé, pas une réponse sur mesure.

## En pratique

```bash
npm run build && ls dist/   # fichiers à publier
```

## Pièges courants

- Statique ne veut pas dire sans JavaScript : le navigateur peut tout animer.
- Un secret dans ces fichiers est public.

## À retenir

- Fichiers prêts.
- Simple à héberger.
