---
mot: PREFER
titre: "En-tête Prefer"
niveau: 2
voir_aussi: [EXPECT, SPEC]
docs:
  - titre: "MDN – En-tête Prefer"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Prefer
defis:
  - affirmation: "`Prefer` exprime un souhait que le serveur peut refuser."
    reponse: vrai
    explication: "La préférence n'est jamais une obligation pour le serveur."
    phrase: "`Prefer` exprime un souhait que le serveur peut refuser."
  - affirmation: "`Prefer` oblige le serveur à répondre dans le format demandé."
    reponse: faux
    explication: "Prefer demande un comportement, Accept négocie le format."
    phrase: "Ne pas confondre avec `Accept` : `Accept` négocie le format, `Prefer` demande un comportement."
---

## Définition

L'en-tête **`Prefer`** exprime une préférence du client, par exemple `return=minimal` pour ne pas recevoir le corps d'une création. Le serveur peut l'ignorer ; quand il l'applique, il peut le confirmer dans `Preference-Applied`.

## Analogie

Une demande écrite « merci de m'appeler plutôt que d'écrire » : le service peut suivre la demande ou l'ignorer, en le disant.

## En pratique

```http
POST /api/articles HTTP/1.1
Host: exemple.fr
Prefer: return=minimal
Content-Length: 0
```

## Pièges courants

- Ignorer la préférence reste valide : c'est un souhait, pas une obligation pour le serveur.
- Ne pas confondre avec `Accept` : `Accept` négocie le format, `Prefer` demande un comportement.

## À retenir

- `Prefer` exprime un souhait que le serveur peut refuser.
- En réponse, `Preference-Applied` dit ce qui a été appliqué.
