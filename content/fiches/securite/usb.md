---
mot: USB
titre: "USB"
niveau: 1
voir_aussi: [BAITING, VIRUS, DEVICE]
docs:
  - titre: ANSSI – Guide d'hygiène informatique
    url: https://cyber.gouv.fr/publications/guide-dhygiene-informatique
defis:
  - affirmation: "Une clé USB sans fichier visible est forcément sans danger."
    reponse: faux
    explication: "Elle peut se comporter comme un clavier et taper des commandes."
    phrase: "Une clé USB inconnue ne se branche pas."
  - affirmation: "On confie une clé trouvée au service informatique."
    reponse: vrai
    explication: "Il peut l'examiner sans exposer le réseau."
    phrase: "Une clé trouvée se remet au service informatique."
---

## Définition

**USB** (Universal Serial Bus) est la prise qui relie périphériques et ordinateurs. En sécurité, **un support inconnu est une porte d'entrée** : il peut contenir un fichier piégé ou se faire passer pour un clavier.

## Analogie

Ramasser un bonbon sans emballage par terre et le manger.

## En pratique

```bash
# Lister les périphériques USB vus par une machine Linux
lsusb   # un « clavier » inattendu doit alerter
```

## Pièges courants

- Brancher une clé trouvée « pour savoir à qui la rendre ».
- Recharger son téléphone sur une prise inconnue en acceptant le transfert de données.

## À retenir

- Une clé USB inconnue ne se branche pas.
- Une clé trouvée se remet au service informatique.
