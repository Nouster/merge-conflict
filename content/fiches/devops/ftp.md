---
mot: FTP
titre: "FTP"
niveau: 1
voir_aussi: [HTTPS, PROXY, STATIC]
docs:
  - titre: "MDN – FTP"
    url: https://developer.mozilla.org/en-US/docs/Glossary/FTP
defis:
  - affirmation: "FTP transmet le mot de passe sans chiffrement."
    reponse: vrai
    explication: "Ancien, il n'est pas chiffré."
    phrase: "Transfert en clair."
  - affirmation: "FTP chiffre les fichiers transférés."
    reponse: faux
    explication: "Copier un site à la main par FTP ne garde aucune trace."
    phrase: "FTP ne protège ni le mot de passe ni les fichiers : préférer SFTP."
---

## Définition

**FTP** transfère des fichiers entre machines. Ancien, il n'est pas chiffré.

## Analogie

Une carte postale : lisible par qui la transporte.

## En pratique

```bash
sftp deploy@example.com   # l'alternative chiffrée
```

## Pièges courants

- FTP ne protège ni le mot de passe ni les fichiers : préférer SFTP.
- Copier un site à la main par FTP ne garde aucune trace.

## À retenir

- Transfert en clair.
- SFTP le remplace.
