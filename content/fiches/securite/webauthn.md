---
mot: WEBAUTHN
titre: "WebAuthn"
niveau: 3
voir_aussi: [PASSKEY, MFA, PHISHING]
docs:
  - titre: "MDN – Web Authentication API"
    url: https://developer.mozilla.org/en-US/docs/Web/API/Web_Authentication_API
defis:
  - affirmation: "Avec WebAuthn, le serveur stocke la clé privée de l'utilisateur."
    reponse: faux
    explication: "Il ne stocke que la clé publique."
    phrase: "La clé privée reste chez l'utilisateur."
  - affirmation: "Une signature WebAuthn est liée au domaine du site."
    reponse: vrai
    explication: "Un faux site ne peut pas la réutiliser."
    phrase: "WebAuthn résiste au hameçonnage."
---

## Définition

**WebAuthn** est le **standard W3C de connexion par clé publique** dans le navigateur. L'appareil signe un défi avec une **clé privée qui ne le quitte pas**, liée au domaine du site.

## Analogie

Un tampon personnel qui n'accepte de marquer que les documents de la bonne administration.

## En pratique

```javascript
async function inscrire(options) {
  // le navigateur crée une paire de clés liée à ce domaine
  return navigator.credentials.create({ publicKey: options });
}
```

## Pièges courants

- Accepter un défi réutilisé ou non aléatoire.
- Ne pas vérifier l'origine côté serveur.

## À retenir

- La clé privée reste chez l'utilisateur.
- WebAuthn résiste au hameçonnage.
- Clé publique au serveur, clé privée sur l'appareil.
