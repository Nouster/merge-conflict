---
mot: TAG
titre: TAG
niveau: 1
voir_aussi: []
docs:
- titre: docs.aws.amazon.com
  url: https://docs.aws.amazon.com/tag-editor/latest/userguide/tagging.html
defis:
- affirmation: Clé et valeur.
  reponse: vrai
  explication: Un tag est une étiquette clé-valeur sur une ressource cloud.
  phrase: Clé et valeur.
- affirmation: 'Bonne idée : écrire les clés différemment (Env, env).'
  reponse: faux
  explication: Les rapports se fragmentent.
  phrase: 'Écrire les clés différemment (Env, env) : les rapports se fragmentent.'
---

## Définition

Un **tag** est une étiquette clé-valeur sur une ressource cloud. Il sert à trier, facturer et automatiser.

## Analogie

L'étiquette sur un carton de déménagement.

## En pratique

```hcl
tags = { env = "prod", equipe = "paiement" } # pour la facture
```

## Pièges courants

- Écrire les clés différemment (Env, env) : les rapports se fragmentent.
- Y mettre des secrets : les tags sont lisibles par beaucoup de monde.

## À retenir

- Clé et valeur.
- Utile pour la facture.
