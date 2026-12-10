---
mot: PARAMETRAGE
titre: Paramétrage (configuration)
niveau: 2
voir_aussi: [VARIABLE, DOTENV, PROPRIETES]
docs:
  - titre: The Twelve-Factor App – III. Configuration
    url: https://12factor.net/fr/config
defis:
  - affirmation: "On peut garder l'URL de la base de prod en dur dans le code."
    reponse: faux
    explication: "Elle change par environnement : elle va dans la configuration."
    phrase: "Tout ce qui change d'un environnement à l'autre sort du code."
  - affirmation: "Le même paquet tourne partout ; seul le paramétrage change."
    reponse: vrai
    explication: "On ne reconstruit pas pour changer un réglage."
    phrase: "Le même paquet tourne partout ; seul le paramétrage change."
---

## Définition

Le **paramétrage** regroupe tout ce qui **change d'un environnement à l'autre** : adresse de la base, clés d'API, options. Il reste **hors du code**, lu au démarrage (variables d'environnement, fichiers).

## Analogie

Le même lave-linge, réglé autrement selon le linge : le programme change, pas la machine.

## En pratique

```bash
export DATABASE_URL=jdbc:postgresql://db:5432/boutique
export PAIEMENT_ACTIF=true
java -jar boutique.jar
```

## Pièges courants

- Écrire une valeur propre à la prod dans le code.
- Reconstruire le paquet pour changer un réglage.

## À retenir

- Tout ce qui change d'un environnement à l'autre sort du code.
- Le même paquet tourne partout ; seul le paramétrage change.
