---
mot: EXPEDITEUR
titre: Expéditeur d'un courriel
niveau: 1
voir_aussi: [USURPATION, HAMECONNAGE, SURVOL]
docs:
  - titre: Cybermalveillance.gouv.fr – Hameçonnage
    url: https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/hameconnage-phishing
defis:
  - affirmation: "Le nom affiché d'un expéditeur est vérifié par la messagerie."
    reponse: faux
    explication: "N'importe qui peut écrire le nom qu'il veut."
    phrase: "Le nom affiché se choisit librement ; seule l'adresse compte."
  - affirmation: "Une adresse proche de la vraie est un signal d'alerte."
    reponse: vrai
    explication: "`banque-secure.co` n'est pas ta banque."
    phrase: "Un domaine qui ressemble au vrai est un signal d'alerte."
---

## Définition

L'**expéditeur** d'un courriel a deux parties : un **nom affiché**, que chacun écrit librement, et une **adresse**. Il faut lire l'adresse complète, et surtout le **domaine** après le `@`. Les domaines sérieux publient SPF, DKIM et DMARC pour qu'on ne puisse pas écrire en leur nom.

## Analogie

Le nom écrit au dos d'une enveloppe : n'importe qui peut y mettre celui de ta banque.

## En pratique

```bash
# Voir si un domaine publie une politique DMARC
dig +short TXT _dmarc.exemple.fr
```

## Pièges courants

- Se fier au nom affiché « Service client Banque » sans regarder l'adresse.
- Ne pas voir la lettre changée dans le domaine : `exemp1e.fr`.

## À retenir

- Le nom affiché se choisit librement ; seule l'adresse compte.
- Un domaine qui ressemble au vrai est un signal d'alerte.
