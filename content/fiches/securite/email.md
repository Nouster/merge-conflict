---
mot: EMAIL
titre: "Courriel"
niveau: 1
voir_aussi: [PHISHING, SPAM, ATTACHMENT]
docs:
  - titre: Cybermalveillance – Hameçonnage
    url: https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/hameconnage-phishing
defis:
  - affirmation: "Si le nom de l'expéditeur est connu, le message est sûr."
    reponse: faux
    explication: "Le nom est libre et le compte peut être piraté."
    phrase: "L'expéditeur d'un courriel peut être usurpé."
  - affirmation: "Un courriel reste stocké chez plusieurs serveurs et destinataires."
    reponse: vrai
    explication: "Un secret envoyé y persiste."
    phrase: "Un courriel n'est pas un coffre : on n'y envoie pas de secret."
---

## Définition

L'**email** (courriel) est un message électronique. **Son expéditeur affiché peut être falsifié** : c'est le canal favori de l'hameçonnage.

## Analogie

Une lettre dont n'importe qui peut écrire l'adresse au dos.

## En pratique

```http
POST /messages/signaler HTTP/1.1
Host: messagerie.exemple.com
Content-Type: application/json

{"motif": "phishing"}
```

## Pièges courants

- Ouvrir une pièce jointe inattendue d'un contact connu.
- Envoyer un mot de passe par courriel.

## À retenir

- L'expéditeur d'un courriel peut être usurpé.
- Un courriel n'est pas un coffre : on n'y envoie pas de secret.
