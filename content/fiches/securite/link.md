---
mot: LINK
titre: "Lien"
niveau: 1
voir_aussi: [URL, HOVER, PHISHING]
docs:
  - titre: Cybermalveillance – Hameçonnage
    url: https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/hameconnage-phishing
defis:
  - affirmation: "Si un lien affiche l'adresse de ma banque, il y mène forcément."
    reponse: faux
    explication: "La destination est définie à part."
    phrase: "Le texte d'un lien ne dit pas où il mène."
  - affirmation: "Survoler un lien montre sa vraie cible."
    reponse: vrai
    explication: "Le navigateur l'affiche en bas de l'écran."
    phrase: "Pour un site sensible, on passe par son favori."
---

## Définition

Un **link** (lien) est un **élément cliquable qui mène à une adresse**. Le texte affiché peut différer de la destination réelle.

## Analogie

Un panneau dont la flèche ne mène pas là où l'inscription le dit.

## En pratique

```html
<a href="https://faux.exemple.net">https://www.banque.fr</a>
```

## Pièges courants

- Juger un lien à son texte.
- Cliquer depuis un message au lieu de saisir l'adresse.

## À retenir

- Le texte d'un lien ne dit pas où il mène.
- Pour un site sensible, on passe par son favori.
