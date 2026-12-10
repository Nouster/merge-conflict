---
mot: LEURRE
titre: Leurre
niveau: 1
voir_aussi: [HAMECONNAGE, URGENCE, SMISHING]
docs:
  - titre: Cybermalveillance.gouv.fr – Hameçonnage
    url: https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/hameconnage-phishing
defis:
  - affirmation: "Un leurre promet toujours un gain."
    reponse: faux
    explication: "Il peut aussi faire peur."
    phrase: "Un leurre peut promettre un gain ou faire peur."
  - affirmation: "Les leurres suivent l'actualité."
    reponse: vrai
    explication: "Impôts, soldes, colis de fin d'année."
    phrase: "Les leurres suivent l'actualité pour paraître crédibles."
---

## Définition

Le **leurre** est l'**appât** d'un faux message : un colis bloqué, un remboursement, un gain, une amende. Il colle souvent à l'**actualité** pour paraître crédible. Il peut jouer sur l'envie (un cadeau) comme sur la peur (une amende à payer).

## Analogie

Le faux insecte au bout de la ligne : il ressemble à la proie, mais cache l'hameçon.

## En pratique

```bash
# Les leurres pointent souvent vers des domaines récents : vérifier leur création
whois colis-livraison-fr.com | grep -i "creation date"
```

## Pièges courants

- Croire qu'un leurre ne joue que sur l'appât du gain.
- Payer « juste 1,99 € » de frais de livraison inattendus.

## À retenir

- Les leurres suivent l'actualité pour paraître crédibles.
- Un leurre peut promettre un gain ou faire peur.
