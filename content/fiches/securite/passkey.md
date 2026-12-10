---
mot: PASSKEY
titre: Passkey (clé d'accès)
niveau: 1
voir_aussi: [MFA, MOTDEPASSE, HAMECONNAGE]
docs:
  - titre: FIDO Alliance – Passkeys
    url: https://fidoalliance.org/passkeys/
defis:
  - affirmation: "Une passkey peut être tapée sur un faux site par erreur."
    reponse: faux
    explication: "Elle est liée au vrai domaine."
    phrase: "Une passkey est liée au vrai domaine : un faux site ne peut pas l'utiliser."
  - affirmation: "Avec une passkey, le site ne garde aucun secret à voler."
    reponse: vrai
    explication: "Seulement une clé publique."
    phrase: "Le site ne garde qu'une clé publique, sans secret à voler."
---

## Définition

Une **passkey** (clé d'accès) remplace le mot de passe par une **paire de clés** : la clé privée reste sur ton appareil, débloquée par empreinte, visage ou code ; le site ne garde que la clé publique. Elle est **liée au domaine** : un faux site ne peut pas la déclencher.

## Analogie

Une clé qui ne rentre que dans la serrure de ta maison, pas dans une copie de la porte.

## En pratique

```javascript
// Côté navigateur : se connecter avec une passkey (WebAuthn)
const preuve = await navigator.credentials.get({
  publicKey: { challenge: defi, rpId: "exemple.fr" }
});
```

## Pièges courants

- Garder un mot de passe faible en secours à côté de la passkey.
- Croire qu'une passkey dispense de vérifier les droits de l'utilisateur.

## À retenir

- Une passkey est liée au vrai domaine : un faux site ne peut pas l'utiliser.
- Le site ne garde qu'une clé publique, sans secret à voler.
