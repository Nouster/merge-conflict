---
mot: URGENCE
titre: Urgence (levier de manipulation)
niveau: 1
voir_aussi: [HAMECONNAGE, INGENIERIE, LEURRE]
docs:
  - titre: Cybermalveillance.gouv.fr – Hameçonnage
    url: https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/hameconnage-phishing
defis:
  - affirmation: "Une vraie banque peut exiger d'agir dans l'heure par un lien reçu."
    reponse: faux
    explication: "Elle ne le fait jamais ainsi."
    phrase: "Une vraie banque ne demande jamais d'agir dans l'heure par un lien reçu."
  - affirmation: "L'urgence sert à t'empêcher de vérifier."
    reponse: vrai
    explication: "On agit avant de réfléchir."
    phrase: "L'urgence sert à empêcher de vérifier."
---

## Définition

L'**urgence** est le levier préféré des arnaqueurs : « compte bloqué dans 24 h », « dernier rappel », « votre patron attend ce virement ». Elle pousse à agir **avant de réfléchir** et de **vérifier**. Le bon réflexe : ralentir et contacter l'organisme par un canal connu.

## Analogie

Le vendeur qui dit « plus que deux minutes pour profiter de l'offre » : on signe sans lire.

## En pratique

```bash
# Repérer les mots de pression dans une boîte de réception exportée
grep -ciE "urgent|immédiatement|dernier rappel|sous 24 ?h" boite.mbox
```

## Pièges courants

- Répondre vite pour « régler le problème » sans vérifier.
- Croire qu'un message est vrai parce qu'il semble pressé et officiel.

## À retenir

- L'urgence sert à empêcher de vérifier.
- Une vraie banque ne demande jamais d'agir dans l'heure par un lien reçu.
