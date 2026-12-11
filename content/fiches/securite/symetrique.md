---
mot: SYMETRIQUE
titre: Chiffrement symétrique
niveau: 2
voir_aussi: [AES, CLEPUBLIQUE, ECHANGE]
docs:
  - titre: ANSSI – Mécanismes cryptographiques
    url: https://cyber.gouv.fr/publications/mecanismes-cryptographiques
defis:
  - affirmation: "Le chiffrement symétrique est plus lent que l'asymétrique."
    reponse: faux
    explication: "Il est bien plus rapide."
    phrase: "Le symétrique est rapide ; sa difficulté est de partager la clé."
  - affirmation: "Le défi du chiffrement symétrique est de partager la clé."
    reponse: vrai
    explication: "Sans qu'elle soit interceptée."
    phrase: "On combine : asymétrique pour la clé, symétrique pour les données."
---

## Définition

En chiffrement **symétrique**, la **même clé** chiffre et déchiffre. Il est **rapide**, idéal pour de gros volumes, mais il faut **partager la clé** sans qu'elle soit interceptée. On combine donc souvent : l'asymétrique échange une clé, le symétrique chiffre les données.

## Analogie

Une boîte à code partagée : la même combinaison ferme et ouvre.

## En pratique

```bash
# Chiffrer puis déchiffrer un fichier avec la même clé
openssl enc -aes-256-cbc -pbkdf2 -in notes.txt -out notes.enc
openssl enc -d -aes-256-cbc -pbkdf2 -in notes.enc -out notes.txt
```

## Pièges courants

- Envoyer la clé dans le même courriel que le fichier chiffré.
- Utiliser l'asymétrique pour chiffrer de gros volumes.

## À retenir

- Le symétrique est rapide ; sa difficulté est de partager la clé.
- On combine : asymétrique pour la clé, symétrique pour les données.
