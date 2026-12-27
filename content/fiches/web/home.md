---
mot: HOME
titre: HOME
niveau: 1
voir_aussi: [DIRECTORY, USER]
docs:
  - titre: MDN – Qu'est-ce qu'une URL ?
    url: https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL
defis:
  - affirmation: "Sur Linux, ~ désigne le dossier personnel de l'utilisateur."
    reponse: vrai
    explication: "Le shell remplace ~ par le chemin du dossier personnel."
    phrase: "Sur Linux, ~ désigne le dossier personnel de l'utilisateur."
  - affirmation: "La racine « / » est toujours la page d'accueil du site."
    reponse: faux
    explication: "Le serveur peut servir la page d'accueil ailleurs ou rediriger."
    phrase: "Croire que `/` est toujours la page d'accueil : le serveur peut la servir ailleurs ou rediriger."
---

## Définition

**Home** (accueil) désigne la page principale d'un site, souvent servie à l'adresse `/`, et, sur Linux, le dossier personnel de l'utilisateur, noté `~`.

## Analogie

Le hall d'un immeuble, point de départ de toutes les visites.

## En pratique

```bash
cd ~
echo "$HOME"  # /home/alice
```

## Pièges courants

- Croire que `/` est toujours la page d'accueil : le serveur peut la servir ailleurs ou rediriger.
- Confondre le dossier personnel (`~`) avec la racine du système : `/` n'est pas `~`.

## À retenir

- La page d'accueil est souvent servie à la racine « / ».
- Sur Linux, ~ désigne le dossier personnel de l'utilisateur.
