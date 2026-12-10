---
mot: IAM
titre: IAM
niveau: 3
voir_aussi: [ASSUMEROLE, SCP, OIDC]
docs:
  - titre: Documentation d'AWS – IAM
    url: https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html
defis:
  - affirmation: "En IAM, tout est permis sauf ce qui est interdit."
    reponse: faux
    explication: "Tout est refusé sauf ce qui est permis."
    phrase: "Donner `\"Action\": \"*\"` pour aller plus vite : le moindre incident devient grave."
  - affirmation: "Un refus explicite l'emporte sur toutes les autorisations."
    reponse: vrai
    explication: "`Deny` gagne."
    phrase: "Un refus explicite l'emporte toujours."
---

## Définition

**IAM** (Identity and Access Management) gère les **identités** et leurs **droits** dans un cloud. Par défaut, **tout est refusé** ; une politique autorise des actions précises sur des ressources précises. On applique le **moindre privilège** : chaque rôle n'a que ce dont il a besoin.

## Analogie

Un trousseau où chaque clé n'ouvre que les portes nécessaires.

## En pratique

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["s3:GetObject"],
      "Resource": "arn:aws:s3:::logs-exemple/*"
    }
  ]
}
```

## Pièges courants

- Donner `"Action": "*"` pour aller plus vite : le moindre incident devient grave.
- Oublier qu'un `Deny` ailleurs bloque même une autorisation explicite.

## À retenir

- Tout est refusé sauf ce qui est explicitement permis.
- Un refus explicite l'emporte toujours.
