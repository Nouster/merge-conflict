---
mot: FIREWALL
titre: Pare-feu
niveau: 1
voir_aussi: [ANTIVIRUS, MALWARE, WORM]
docs:
  - titre: ANSSI – Guide d'hygiène informatique
    url: https://cyber.gouv.fr/publications/guide-dhygiene-informatique
defis:
  - affirmation: "Un pare-feu lit et bloque les virus dans les pièces jointes."
    reponse: faux
    explication: "Il filtre les connexions, pas le contenu."
    phrase: "Un pare-feu filtre les connexions, pas le contenu des fichiers."
  - affirmation: "Un bon pare-feu bloque tout par défaut, sauf ce qui est autorisé."
    reponse: vrai
    explication: "Liste d'autorisations."
    phrase: "On bloque tout par défaut, puis on ouvre le nécessaire."
---

## Définition

Un **pare-feu** filtre le **trafic réseau** selon des règles : quelle machine, quel port, quel sens. La bonne règle de départ : **tout bloquer**, puis n'ouvrir que le nécessaire. Il ne lit pas le contenu des fichiers : c'est le rôle d'autres outils.

## Analogie

Le portier d'un immeuble : il vérifie qui entre et par quelle porte, pas ce qu'il y a dans les sacs.

## En pratique

```bash
sudo ufw default deny incoming   # tout bloquer en entrée
sudo ufw allow 443/tcp           # n'ouvrir que le HTTPS
sudo ufw enable
```

## Pièges courants

- Ouvrir tous les ports « le temps de tester » et oublier de refermer.
- Croire qu'un pare-feu protège d'une pièce jointe piégée.

## À retenir

- Un pare-feu filtre les connexions, pas le contenu des fichiers.
- On bloque tout par défaut, puis on ouvre le nécessaire.
