---
mot: PAYLOAD
titre: Charge utile (payload)
niveau: 2
voir_aussi: [EXPLOIT, XSS, JWT]
docs:
  - titre: OWASP – Injection Prevention
    url: https://cheatsheetseries.owasp.org/cheatsheets/Injection_Prevention_Cheat_Sheet.html
defis:
  - affirmation: "Le payload d'un JWT signé est chiffré."
    reponse: faux
    explication: "Il est seulement encodé en Base64URL."
    phrase: "Le payload d'un JWT est lisible par tous."
  - affirmation: "Un même exploit peut transporter différents payloads."
    reponse: vrai
    explication: "L'exploit ouvre la porte, le payload agit."
    phrase: "On distingue le moyen d'entrée et la charge."
---

## Définition

Le **payload** est la **partie utile** d'un message. En sécurité, c'est **ce qui produit l'effet recherché** une fois la faille atteinte : script, commande, fragment SQL.

## Analogie

Dans un colis piégé de cinéma, l'emballage sert à entrer ; le contenu fait l'effet.

## En pratique

```bash
# Charge de test inoffensive contre une XSS réfléchie (sur TA propre appli)
curl "http://localhost:8080/recherche?q=%3Cscript%3Ealert(1)%3C%2Fscript%3E"
```

## Pièges courants

- Filtrer quelques payloads connus au lieu de corriger la faille.
- Mettre un secret dans le payload d'un JWT.

## À retenir

- Le payload d'un JWT est lisible par tous.
- On distingue le moyen d'entrée et la charge.
- Exploit : comment entrer ; payload : ce qui s'exécute.
- Corriger la cause, pas la charge.
