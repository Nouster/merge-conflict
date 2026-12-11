---
mot: LOCALHOST
titre: localhost
niveau: 1
voir_aussi: [PORT, DNS, URL]
docs:
  - titre: "MDN – Glossaire : localhost"
    url: https://developer.mozilla.org/fr/docs/Glossary/Localhost
defis:
  - affirmation: "Une page sur `localhost` est visible par tout Internet."
    reponse: faux
    explication: "Elle ne quitte pas la machine."
    phrase: "Une requête vers localhost ne quitte pas la machine."
  - affirmation: "`localhost` correspond à l'adresse 127.0.0.1."
    reponse: vrai
    explication: "L'adresse de « soi-même »."
    phrase: "`localhost` correspond à l'adresse 127.0.0.1."
---

## Définition

**localhost** désigne **sa propre machine**. Une requête vers `http://localhost:8080` ne sort pas de l'ordinateur : c'est l'adresse habituelle pendant le développement.

## Analogie

Se téléphoner à soi-même : la ligne ne sort pas de la maison.

## En pratique

```bash
curl http://localhost:8080/livres
ping -c 1 localhost      # répond 127.0.0.1
```

## Pièges courants

- Envoyer à un collègue un lien `localhost` : chez lui, il désigne sa propre machine.
- Oublier le port dans l'adresse.

## À retenir

- Une requête vers localhost ne quitte pas la machine.
- `localhost` correspond à l'adresse 127.0.0.1.
