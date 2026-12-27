---
mot: CRACK
titre: "Cassage"
niveau: 1
voir_aussi: [HASH, BRUTEFORCE, DICTIONARY]
docs:
  - titre: ANSSI – Authentification multifacteur et mots de passe
    url: https://cyber.gouv.fr/publications/recommandations-relatives-lauthentification-multifacteur-et-aux-mots-de-passe
defis:
  - affirmation: "Une empreinte est impossible à attaquer car elle est irréversible."
    reponse: faux
    explication: "On devine des candidats et on compare."
    phrase: "Un mot de passe court se casse vite à partir de son empreinte."
  - affirmation: "Les logiciels piratés sont un vecteur fréquent d'infection."
    reponse: vrai
    explication: "Ils viennent de sources non fiables."
    phrase: "Une fonction de hachage lente et salée ralentit le cassage."
---

## Définition

**Crack** désigne le fait de **casser une protection**, par exemple retrouver un mot de passe à partir de son empreinte. Le mot désigne aussi un programme qui contourne une licence.

## Analogie

Essayer les combinaisons d'un cadenas jusqu'à ce qu'il s'ouvre.

## En pratique

```bash
# Audit de ses propres empreintes, avec autorisation
john --wordlist=liste.txt empreintes.txt
```

## Pièges courants

- Installer un « crack » de logiciel : il cache souvent un programme malveillant.
- Penser qu'un mot de passe court avec un symbole résiste.

## À retenir

- Un mot de passe court se casse vite à partir de son empreinte.
- Une fonction de hachage lente et salée ralentit le cassage.
