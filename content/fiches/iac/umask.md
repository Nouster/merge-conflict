---
mot: UMASK
titre: umask
niveau: 2
voir_aussi: [BECOME, SHELL]
docs:
  - titre: Manuel Linux – umask
    url: https://man7.org/linux/man-pages/man2/umask.2.html
defis:
  - affirmation: "Changer l'umask modifie les droits des fichiers existants."
    reponse: faux
    explication: "Il n'agit qu'à la création."
    phrase: "Croire qu'il ajoute des droits : il ne fait qu'en retirer."
  - affirmation: "L'umask retire des droits aux nouveaux fichiers."
    reponse: vrai
    explication: "C'est un masque."
    phrase: "L'umask retire des droits à la création."
---

## Définition

L'**umask** est un masque qui **retire des droits** aux fichiers et dossiers au moment où ils sont créés. Il évite qu'ils naissent trop ouverts.

## Analogie

Un pochoir posé avant de peindre : ce qu'il couvre ne sera jamais coloré.

## En pratique

```bash
umask 027          # retire : écriture au groupe, tout aux autres
touch notes.txt    # créé en 640
```

## Pièges courants

- Croire qu'il ajoute des droits : il ne fait qu'en retirer.
- Croire qu'il modifie les fichiers existants : seuls les nouveaux sont concernés.

## À retenir

- L'umask retire des droits à la création.
- 022 donne 644 pour un fichier.
