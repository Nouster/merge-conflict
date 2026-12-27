---
mot: ECC
titre: Cryptographie à courbes elliptiques
niveau: 2
voir_aussi: [RSA, PUBLICKEY, EXCHANGE]
docs:
  - titre: NIST – SP 800-186
    url: https://csrc.nist.gov/pubs/sp/800/186/final
defis:
  - affirmation: "ECC est un algorithme symétrique."
    reponse: faux
    explication: "Il repose sur une paire de clés."
    phrase: "ECC est asymétrique."
  - affirmation: "ECC atteint une sécurité comparable à RSA avec des clés plus courtes."
    reponse: vrai
    explication: "256 bits valent environ 3072 bits RSA."
    phrase: "Les clés ECC sont bien plus courtes."
---

## Définition

**ECC** regroupe des algorithmes **à clé publique fondés sur les courbes elliptiques** : signatures et échange de clés avec des clés courtes, donc rapides.

## Analogie

Une petite clé de sécurité moderne, aussi solide qu'un énorme trousseau ancien.

## En pratique

```bash
ssh-keygen -t ed25519 -C "poste-de-dev"
openssl ecparam -name prime256v1 -genkey -noout -out cle.pem
```

## Pièges courants

- Comparer les tailles de clés entre familles sans conversion.
- Inventer ses propres courbes.

## À retenir

- ECC est asymétrique.
- Les clés ECC sont bien plus courtes.
- Asymétrique, clés courtes.
- Utiliser des courbes reconnues.
