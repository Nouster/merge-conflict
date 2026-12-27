---
mot: FRAUD
titre: "Fraude"
niveau: 1
voir_aussi: [SCAM, PHISHING, IDENTITY]
docs:
  - titre: Cybermalveillance – Bonnes pratiques
    url: https://www.cybermalveillance.gouv.fr/bonnes-pratiques
  - titre: Cybermalveillance – Faux conseiller bancaire
    url: https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/arnaque-faux-conseiller-bancaire
defis:
  - affirmation: "Un courriel du directeur suffit à justifier un virement urgent."
    reponse: faux
    explication: "L'expéditeur peut être usurpé : on confirme autrement."
    phrase: "La fraude repose sur une tromperie pour obtenir un gain."
  - affirmation: "On vérifie une demande de paiement inhabituelle par un second canal."
    reponse: vrai
    explication: "Un appel au numéro déjà connu déjoue la plupart des arnaques."
    phrase: "Toute demande d'argent inhabituelle se vérifie par un autre canal."
---

## Définition

La **fraude** est une **tromperie volontaire pour obtenir un gain**, souvent de l'argent. En informatique, elle passe par de faux messages, de faux sites ou des identités volées.

## Analogie

Un faux agent qui sonne à la porte avec une fausse carte pour se faire remettre de l'argent.

## En pratique

```bash
# Un virement demandé par courriel se confirme par un autre canal
whois exemple.fr | grep -i "created"   # un domaine très récent est un signal d'alerte
```

## Pièges courants

- Croire que seuls les naïfs se font avoir : les scénarios visent aussi les experts pressés.
- Valider un nouveau RIB sur la foi d'un seul courriel.

## À retenir

- La fraude repose sur une tromperie pour obtenir un gain.
- Toute demande d'argent inhabituelle se vérifie par un autre canal.
