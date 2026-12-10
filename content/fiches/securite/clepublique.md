---
mot: CLEPUBLIQUE
titre: Clé publique
niveau: 2
voir_aussi: [CLEPRIVEE, RSA, CERTIFICAT]
docs:
  - titre: ANSSI – Mécanismes cryptographiques
    url: https://cyber.gouv.fr/publications/mecanismes-cryptographiques
defis:
  - affirmation: "Publier sa clé publique met ses données en danger."
    reponse: faux
    explication: "Elle est faite pour être donnée."
    phrase: "La clé publique est faite pour être partagée."
  - affirmation: "Il faut vérifier à qui appartient une clé publique."
    reponse: vrai
    explication: "C'est le rôle d'un certificat."
    phrase: "Il faut vérifier à qui elle appartient."
---

## Définition

La **clé publique** est la moitié **partageable** d'une paire de clés. Tout le monde peut l'utiliser pour **chiffrer** un message que seul le propriétaire lira, ou **vérifier** sa signature. Le risque n'est pas qu'on la voie, mais qu'on te donne **une fausse** : un certificat lie la clé à son propriétaire.

## Analogie

Une boîte aux lettres : tout le monde peut y déposer, seul le propriétaire a la clé pour la vider.

## En pratique

```bash
ssh-keygen -t ed25519 -f ~/.ssh/id_projet   # crée la paire
cat ~/.ssh/id_projet.pub                     # la clé publique, à donner
```

## Pièges courants

- Accepter une clé publique sans vérifier son empreinte.
- Confondre les deux fichiers et envoyer la clé privée.

## À retenir

- La clé publique est faite pour être partagée.
- Il faut vérifier à qui elle appartient.
