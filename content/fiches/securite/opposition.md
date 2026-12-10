---
mot: OPPOSITION
titre: Droit d'opposition
niveau: 1
voir_aussi: [CONSENTEMENT, EFFACEMENT, RGPD]
docs:
  - titre: CNIL – Le droit d'opposition
    url: https://www.cnil.fr/fr/le-droit-dopposition-refuser-lutilisation-de-vos-donnees
defis:
  - affirmation: "Il faut se justifier pour refuser la prospection commerciale."
    reponse: faux
    explication: "Pour la prospection, pas besoin de motif."
    phrase: "Pour la prospection, l'opposition se fait sans justification."
  - affirmation: "Le lien de désabonnement d'un courriel publicitaire exerce ce droit."
    reponse: vrai
    explication: "Il doit marcher en un clic."
    phrase: "Le lien de désabonnement doit marcher en un clic."
---

## Définition

Le **droit d'opposition** permet de **refuser** qu'une donnée soit utilisée pour un traitement. Pour la **prospection commerciale**, il s'exerce **sans justification**. Le lien « se désabonner » en bas d'un courriel publicitaire en est l'usage le plus courant.

## Analogie

Coller un « Stop pub » sur sa boîte aux lettres.

## En pratique

```sql
CREATE TABLE clients (email TEXT, opposition_prospection BOOLEAN);
-- Respecter l'opposition avant chaque envoi
SELECT email FROM clients WHERE opposition_prospection = FALSE;
```

## Pièges courants

- Demander un motif pour arrêter la prospection.
- Faire un désabonnement qui exige de se connecter avec un mot de passe oublié.

## À retenir

- Pour la prospection, l'opposition se fait sans justification.
- Le lien de désabonnement doit marcher en un clic.
