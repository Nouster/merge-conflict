---
mot: "PRERECEIVE"
titre: "Hook pre-receive"
niveau: 3
voir_aussi: [PREPUSH, BYPASS]
docs:
  - titre: "Documentation Git – Hook pre-receive"
    url: https://git-scm.com/docs/githooks
defis:
  - affirmation: "Le client peut désactiver un hook serveur."
    reponse: faux
    explication: "Il ne le peut pas."
    phrase: "Y faire des contrôles lents."
  - affirmation: "Un refus vaut pour toutes les références."
    reponse: vrai
    explication: "Il s'exécute sur le serveur."
    phrase: "Il s'exécute sur le serveur."
---

## Définition

Le hook **pre-receive** **valide un push côté serveur** et peut tout refuser.

## Analogie

Le vigile à l'entrée de l'entrepôt.

## En pratique

```bash
cat hooks/pre-receive
```

## Pièges courants

- Y faire des contrôles lents.
- Refuser sans message utile.

## À retenir

- Il s'exécute sur le serveur.
- `--no-verify` ne le saute pas.
