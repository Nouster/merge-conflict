---
mot: SPAM
titre: "Courrier indésirable"
niveau: 1
voir_aussi: [EMAIL, PHISHING]
docs:
  - titre: Cybermalveillance – Hameçonnage
    url: https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/hameconnage-phishing
defis:
  - affirmation: "Répondre à un spam permet de ne plus en recevoir."
    reponse: faux
    explication: "Cela confirme votre adresse."
    phrase: "Le spam est envoyé en masse sans demande."
  - affirmation: "Signaler un spam aide le filtre."
    reponse: vrai
    explication: "Il apprend à le reconnaître."
    phrase: "On le signale sans répondre."
---

## Définition

Le **spam** est un **message non sollicité envoyé en masse**, souvent publicitaire, parfois porteur d'une arnaque ou d'un fichier piégé.

## Analogie

Les prospectus qui débordent de la boîte aux lettres.

## En pratique

```bash
# Lire les résultats des contrôles d'authenticité d'un message enregistré
grep -i "^Authentication-Results" message.eml
```

## Pièges courants

- Cliquer sur « se désabonner » dans un message clairement frauduleux.
- Répondre pour protester : cela confirme que l'adresse existe.

## À retenir

- Le spam est envoyé en masse sans demande.
- On le signale sans répondre.
