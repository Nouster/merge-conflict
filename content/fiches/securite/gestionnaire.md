---
mot: GESTIONNAIRE
titre: Gestionnaire de mots de passe
niveau: 1
voir_aussi: [MOTDEPASSE, COFFRE, REUTILISER]
docs:
  - titre: ANSSI – Recommandations relatives à l'authentification multifacteur et aux mots de passe
    url: https://cyber.gouv.fr/publications/recommandations-relatives-lauthentification-multifacteur-et-aux-mots-de-passe
defis:
  - affirmation: "Un gestionnaire de mots de passe envoie tes secrets en clair à son éditeur."
    reponse: faux
    explication: "Ils sont chiffrés sur ton appareil."
    phrase: "Le coffre est chiffré sur l'appareil, avec le mot de passe maître."
  - affirmation: "Un gestionnaire refuse de remplir un faux site."
    reponse: vrai
    explication: "Le domaine ne correspond pas."
    phrase: "Le gestionnaire ne remplit que sur le bon domaine."
---

## Définition

Un **gestionnaire de mots de passe** crée un mot de passe **long et unique** pour chaque site, le garde dans un **coffre chiffré** et le remplit à ta place. Tu ne retiens plus qu'un seul secret : le mot de passe maître. Il ne remplit que sur le **bon domaine**, ce qui déjoue aussi les faux sites.

## Analogie

Un trousseau de clés rangé dans un coffre dont toi seul as la combinaison.

## En pratique

```bash
# KeePassXC en ligne de commande : générer un secret de 24 caractères
keepassxc-cli generate --length 24 --lower --upper --numeric --special
```

## Pièges courants

- Choisir un mot de passe maître court ou déjà utilisé ailleurs.
- Copier-coller ses secrets dans un faux site parce que le remplissage automatique « ne marche pas ».

## À retenir

- Le coffre est chiffré sur l'appareil, avec le mot de passe maître.
- Le gestionnaire ne remplit que sur le bon domaine.
