---
mot: SOPS
titre: SOPS
niveau: 3
voir_aussi: [KMS, VAULT, SENSITIVE]
docs:
  - titre: Documentation de SOPS
    url: https://getsops.io/docs/
defis:
  - affirmation: "SOPS chiffre tout le fichier, clés comprises."
    reponse: faux
    explication: "Seules les valeurs sont chiffrées."
    phrase: "Committer la version déchiffrée par erreur : ajouter un hook qui la refuse."
  - affirmation: "Un fichier SOPS se versionne et ses diffs restent lisibles."
    reponse: vrai
    explication: "Les clés sont en clair."
    phrase: "Le fichier chiffré se versionne dans Git."
---

## Définition

**SOPS** chiffre les **valeurs** d'un fichier YAML, JSON ou `.env` en laissant les **clés lisibles**. Le fichier se versionne dans Git, ses diffs restent compréhensibles, et le déchiffrement passe par une clé KMS, age ou PGP.

## Analogie

Une lettre où seuls les montants sont masqués : on voit de quoi elle parle, pas les chiffres.

## En pratique

```bash
sops --encrypt --age age1exemple secrets.yaml > secrets.enc.yaml
sops --decrypt secrets.enc.yaml
```

## Pièges courants

- Committer la version déchiffrée par erreur : ajouter un hook qui la refuse.
- Partager une seule clé de déchiffrement pour tous les environnements.

## À retenir

- SOPS chiffre les valeurs et laisse les clés lisibles.
- Le fichier chiffré se versionne dans Git.
