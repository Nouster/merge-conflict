---
mot: HACKER
titre: "Hacker"
niveau: 1
voir_aussi: [WHITEHAT, BLACKHAT, EXPLOIT]
docs:
  - titre: ANSSI – Glossaire
    url: https://cyber.gouv.fr/glossaire
defis:
  - affirmation: "Tous les hackers agissent illégalement."
    reponse: faux
    explication: "Beaucoup travaillent avec l'accord des propriétaires."
    phrase: "Hacker ne veut pas forcément dire pirate."
  - affirmation: "Un test d'intrusion exige une autorisation préalable."
    reponse: vrai
    explication: "Elle fixe le périmètre et protège le testeur."
    phrase: "Sans autorisation, s'introduire dans un système est un délit."
---

## Définition

Un **hacker** est une personne qui **comprend un système assez pour le détourner**. Selon son intention et l'autorisation obtenue, il protège ou il attaque.

## Analogie

Un serrurier : il peut dépanner un habitant ou cambrioler.

## En pratique

```yaml
cadre_de_test:
  autorisation_ecrite: true   # sans elle, l'intrusion est illégale
  perimetre: [app.exemple.fr]
```

## Pièges courants

- Confondre systématiquement hacker et criminel.
- Tester un site « pour rendre service » sans autorisation.

## À retenir

- Hacker ne veut pas forcément dire pirate.
- Sans autorisation, s'introduire dans un système est un délit.
