---
mot: URL
titre: URL
niveau: 1
voir_aussi: [HTTP, DNS, PORT, REQUETE]
docs:
  - titre: MDN – Qu'est-ce qu'une URL ?
    url: https://developer.mozilla.org/fr/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL
defis:
  - affirmation: "Une URL peut contenir des espaces tels quels."
    reponse: faux
    explication: "Les espaces et caractères spéciaux doivent être encodés, par exemple en %20."
    phrase: "Mettre des espaces ou des accents tels quels : ils doivent être encodés (`%20` pour un espace)."
  - affirmation: "Le nom de domaine n'est qu'une partie de l'URL."
    reponse: vrai
    explication: "L'URL contient aussi le protocole, le chemin et parfois des paramètres."
    phrase: "Confondre l'URL et le nom de domaine : le domaine n'est qu'une partie de l'adresse."
---

## Définition

Une **URL** est l'adresse complète d'une ressource : le protocole, le nom de domaine, parfois le port, le chemin, puis des paramètres après « ? ». Elle dit **où** se trouve la ressource et **comment** la joindre.

## Analogie

Une adresse postale complète : ville, rue, numéro, puis « à l'attention de » pour la bonne personne.

## En pratique

```json
{
  "url": "https://www.exemple.fr:443/livres?auteur=Hugo",
  "protocole": "https",
  "domaine": "www.exemple.fr",
  "port": 443,
  "chemin": "/livres",
  "parametres": "auteur=Hugo"
}
```

## Pièges courants

- Mettre des espaces ou des accents tels quels : ils doivent être encodés (`%20` pour un espace).
- Confondre l'URL et le nom de domaine : le domaine n'est qu'une partie de l'adresse.

## À retenir

- protocole://domaine:port/chemin?paramètres
- Une URL désigne une ressource.
