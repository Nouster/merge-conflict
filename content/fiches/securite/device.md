---
mot: DEVICE
titre: "Appareil"
niveau: 1
voir_aussi: [PHONE, LOCK, UPDATE]
docs:
  - titre: ANSSI – Guide d'hygiène informatique
    url: https://cyber.gouv.fr/publications/guide-dhygiene-informatique
defis:
  - affirmation: "Un appareil verrouillé n'a jamais besoin de mises à jour."
    reponse: faux
    explication: "Les failles restent exploitables."
    phrase: "Un appareil perdu doit pouvoir être effacé ou déconnecté à distance."
  - affirmation: "Chiffrer le disque protège les données d'un appareil volé."
    reponse: vrai
    explication: "Sans la clé, elles restent illisibles."
    phrase: "On retire des comptes les appareils qu'on n'utilise plus."
---

## Définition

Un **device** (appareil) est un **équipement qui accède aux données** : ordinateur, téléphone, objet connecté. Il faut le verrouiller, le mettre à jour et savoir le révoquer.

## Analogie

Un trousseau de clés : perdu, on change les serrures.

## En pratique

```yaml
appareil:
  chiffrement_disque: true
  verrouillage_auto: true
  mises_a_jour: automatiques
```

## Pièges courants

- Oublier de retirer un ancien téléphone de son compte.
- Vendre un appareil sans l'effacer.

## À retenir

- Un appareil perdu doit pouvoir être effacé ou déconnecté à distance.
- On retire des comptes les appareils qu'on n'utilise plus.
