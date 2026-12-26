---
mot: "HORSLIGNE"
titre: "Travail hors ligne"
niveau: 1
voir_aussi: ["LOCAL", "CLONE", "PUSH"]
docs:
  - titre: "Documentation Git – Travail hors ligne"
    url: https://git-scm.com/docs/gittutorial
defis:
  - affirmation: "On ne peut pas valider sans connexion."
    reponse: faux
    explication: "Le commit reste sur la machine."
    phrase: "Attendre le réseau pour valider son travail."
  - affirmation: "`git log` fonctionne sans réseau."
    reponse: vrai
    explication: "Seuls les échanges avec le serveur exigent le réseau."
    phrase: "Seuls les échanges avec le serveur exigent le réseau."
---

## Définition

Grâce à l'historique complet en local, on peut **valider, comparer et changer de branche sans réseau**.

## Analogie

Écrire dans son carnet dans le train et poster la lettre à l'arrivée.

## En pratique

```bash
git commit -am "Travail dans le train"
git push
```

## Pièges courants

- Attendre le réseau pour valider son travail.
- Oublier de pousser une fois reconnecté.

## À retenir

- Seuls les échanges avec le serveur exigent le réseau.
- Un commit est local.
