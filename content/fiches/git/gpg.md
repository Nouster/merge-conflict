---
mot: GPG
titre: GPG
niveau: 3
voir_aussi: [SIGNATURE, CLE, VERIFIED, SSH]
docs:
  - titre: GitHub – Signer des commits
    url: https://docs.github.com/fr/authentication/managing-commit-signature-verification/signing-commits
defis:
  - affirmation: "GPG est le seul moyen de signer un commit."
    reponse: faux
    explication: "Depuis Git 2.34, une clé SSH peut aussi signer (`gpg.format ssh`)."
    phrase: "Exporter la clé privée sur un serveur : elle ne doit pas quitter ta machine."
  - affirmation: "La clé publique GPG se dépose sur GitHub."
    reponse: vrai
    explication: "Les commits signés y apparaissent « Verified »."
    phrase: "Depuis Git 2.34, SSH peut aussi signer."
---

## Définition

**GPG** est l'outil qui fournit les **clés** pour **signer un commit ou un tag**. La clé **privée** signe ; la clé **publique**, déposée sur la plateforme, permet de **vérifier**.

## Analogie

Un tampon personnel : le tampon reste chez toi, son empreinte est connue de tous.

## En pratique

```bash
gpg --full-generate-key                    # crée la paire de clés
gpg --list-secret-keys --keyid-format=long
git config --global user.signingkey 3AA5C34371567BD2
git commit -S -m "Commit signé"
```

## Pièges courants

- Exporter la clé privée sur un serveur : elle ne doit pas quitter ta machine.
- Faire expirer la clé sans la renouveler : les anciens commits restent valides, mais plus de nouveaux.

## À retenir

- Privée signe, publique vérifie.
- Depuis Git 2.34, SSH peut aussi signer.
