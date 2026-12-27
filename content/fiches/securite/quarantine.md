---
mot: QUARANTINE
titre: Quarantaine
niveau: 2
voir_aussi: [ANTIVIRUS, MALWARE, SANDBOX]
docs:
  - titre: ANSSI – Guide d'hygiène informatique
    url: https://cyber.gouv.fr/publications/guide-dhygiene-informatique
defis:
  - affirmation: "Mettre un fichier en quarantaine le supprime définitivement."
    reponse: faux
    explication: "Il est isolé et peut être restauré."
    phrase: "La quarantaine isole sans détruire."
  - affirmation: "Un fichier en quarantaine ne peut plus s'exécuter normalement."
    reponse: vrai
    explication: "C'est le but de l'isolement."
    phrase: "La quarantaine empêche le fichier suspect d'agir."
---

## Définition

La **quarantaine** consiste à **isoler un fichier ou une machine suspecte** pour l'empêcher de nuire, le temps de vérifier. Rien n'est détruit : une erreur de détection reste réparable.

## Analogie

Un bagage douteux mis à l'écart : on ne le brûle pas, on l'examine loin du public.

## En pratique

```bash
mkdir -p ~/quarantaine
mv piece_jointe.bin ~/quarantaine/
chmod 000 ~/quarantaine/piece_jointe.bin   # plus lisible ni exécutable
```

## Pièges courants

- Restaurer un fichier sans vérifier pourquoi il a été isolé.

## À retenir

- La quarantaine isole sans détruire.
- La quarantaine empêche le fichier suspect d'agir.
- Isoler d'abord, décider ensuite.
- La quarantaine est réversible.
