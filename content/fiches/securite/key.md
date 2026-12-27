---
mot: KEY
titre: "Clé cryptographique"
niveau: 1
voir_aussi: [CIPHER, PRIVATEKEY, PUBLICKEY]
docs:
  - titre: ANSSI – Mécanismes cryptographiques
    url: https://cyber.gouv.fr/publications/mecanismes-cryptographiques
defis:
  - affirmation: "Une clé peut être publiée dans le dépôt si le code est privé."
    reponse: faux
    explication: "Le dépôt peut fuiter et l'historique reste."
    phrase: "Une clé se génère avec un aléa sûr et se garde secrète."
  - affirmation: "La clé publique peut être distribuée."
    reponse: vrai
    explication: "Elle ne permet pas de retrouver la clé privée."
    phrase: "En asymétrique, seule la clé publique se diffuse."
---

## Définition

Une **key** (clé) est une **valeur secrète ou publique utilisée par un algorithme** pour chiffrer, déchiffrer ou signer. La protection des données dépend de sa protection.

## Analogie

La clé d'un coffre : le coffre est connu, seule la clé compte.

## En pratique

```bash
# Générer une clé aléatoire de 256 bits
openssl rand -hex 32
```

## Pièges courants

- Écrire la clé dans le code source.
- Utiliser la même clé partout et pour toujours.

## À retenir

- Une clé se génère avec un aléa sûr et se garde secrète.
- En asymétrique, seule la clé publique se diffuse.
