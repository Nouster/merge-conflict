---
mot: SCELLER
titre: Sceller une preuve
niveau: 3
voir_aussi: [PREUVE, FORENSIQUE, HACHAGE]
docs:
  - titre: ANSSI – Recommandations pour la réponse à incident
    url: https://cyber.gouv.fr/publications
defis:
  - affirmation: "Une copie de disque est recevable même sans empreinte."
    reponse: faux
    explication: "Rien ne prouverait qu'elle n'a pas changé."
    phrase: "Une empreinte prouve qu'une copie n'a pas changé."
  - affirmation: "On note qui a manipulé chaque preuve, et quand."
    reponse: vrai
    explication: "La chaîne de possession."
    phrase: "La chaîne de possession note qui a manipulé chaque preuve."
---

## Définition

**Sceller** une preuve numérique, c'est calculer son **empreinte** (SHA-256) dès sa création, la noter et la garder à part. Toute modification change l'empreinte. On tient aussi une **chaîne de possession** : qui a eu la preuve, quand, pour quoi faire.

## Analogie

Le scellé posé par la police sur une porte : on voit tout de suite si quelqu'un l'a ouverte.

## En pratique

```bash
sha256sum disque.img | tee disque.img.sha256   # sceller à la création
sha256sum -c disque.img.sha256                 # vérifier avant chaque analyse
```

## Pièges courants

- Travailler sur la copie avant d'avoir calculé son empreinte.
- Oublier de noter qui a manipulé la preuve.

## À retenir

- Une empreinte prouve qu'une copie n'a pas changé.
- La chaîne de possession note qui a manipulé chaque preuve.
