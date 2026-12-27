---
mot: PLAINTEXT
titre: "Texte en clair"
niveau: 1
voir_aussi: [CIPHER, ENCRYPT, HASH]
docs:
  - titre: ANSSI – Mécanismes cryptographiques
    url: https://cyber.gouv.fr/publications/mecanismes-cryptographiques
defis:
  - affirmation: "Un mot de passe encodé en Base64 est protégé."
    reponse: faux
    explication: "Le décodage ne demande aucune clé."
    phrase: "Ce qui est en clair est lisible par quiconque y accède."
  - affirmation: "Les mots de passe ne doivent jamais être stockés en clair."
    reponse: vrai
    explication: "On conserve une empreinte lente et salée."
    phrase: "Base64 n'est pas un chiffrement."
---

## Définition

Le **plaintext** (texte en clair) est le **message lisible avant chiffrement** ou après déchiffrement. Conservé ou transmis ainsi, il est exposé à quiconque y accède.

## Analogie

Une carte postale lisible par tous les facteurs.

## En pratique

```bash
# Chiffrer un fichier en clair avec une phrase secrète
gpg --symmetric --cipher-algo AES256 notes.txt
```

## Pièges courants

- Écrire un mot de passe en clair dans un fichier ou un journal.
- Confondre encodage Base64 et chiffrement : Base64 se relit sans clé.

## À retenir

- Ce qui est en clair est lisible par quiconque y accède.
- Base64 n'est pas un chiffrement.
