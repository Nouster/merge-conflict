---
mot: ATTACHMENT
titre: "Pièce jointe"
niveau: 1
voir_aussi: [EMAIL, MACRO, PHISHING]
docs:
  - titre: Cybermalveillance – Hameçonnage
    url: https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/hameconnage-phishing
defis:
  - affirmation: "Un fichier nommé « .pdf » est toujours un PDF."
    reponse: faux
    explication: "Le nom peut mentir."
    phrase: "Une pièce jointe inattendue se vérifie avant d'être ouverte."
  - affirmation: "Un message inattendu avec pièce jointe doit être confirmé autrement."
    reponse: vrai
    explication: "Le compte de l'expéditeur peut être piraté."
    phrase: "Le nom d'un fichier ne garantit pas son contenu."
---

## Définition

Un **attachment** est un **fichier joint à un message**. C'est un moyen courant de livrer un programme malveillant.

## Analogie

Un colis inattendu : on vérifie l'expéditeur avant d'ouvrir.

## En pratique

```bash
# Vérifier le type réel d'un fichier, quel que soit son nom
file facture.pdf
```

## Pièges courants

- Se fier à l'extension ou à l'icône.
- Ouvrir parce que l'expéditeur est connu, sans que le message soit attendu.

## À retenir

- Une pièce jointe inattendue se vérifie avant d'être ouverte.
- Le nom d'un fichier ne garantit pas son contenu.
