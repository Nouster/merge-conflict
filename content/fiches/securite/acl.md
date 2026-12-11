---
mot: ACL
titre: Liste de contrôle d'accès
niveau: 2
voir_aussi: [PERMISSION, RBAC, SUDO]
docs:
  - titre: Red Hat – Listes de contrôle d'accès
    url: https://docs.redhat.com/fr/documentation/red_hat_enterprise_linux/9/html/configuring_basic_system_settings/managing-file-system-permissions
defis:
  - affirmation: "Une ACL est attachée à l'utilisateur."
    reponse: faux
    explication: "Elle est attachée à la ressource."
    phrase: "Une ACL est attachée à la ressource."
  - affirmation: "Les droits `rwx` d'un fichier Linux sont une ACL simple."
    reponse: vrai
    explication: "Propriétaire, groupe, autres."
    phrase: "Les droits `rwx` Linux sont une ACL simple."
---

## Définition

Une **ACL** (Access Control List) est une liste **attachée à une ressource** qui dit **qui** peut faire **quoi** dessus : lire, écrire, supprimer. Les droits `rwx` d'un fichier Linux en sont une version simple ; `setfacl` permet d'ajouter des personnes précises.

## Analogie

La liste des invités affichée à l'entrée d'une salle.

## En pratique

```bash
setfacl -m u:lea:r rapport.pdf   # Léa peut lire ce fichier
getfacl rapport.pdf               # afficher la liste
```

## Pièges courants

- Ajouter des exceptions dans les ACL jusqu'à ne plus savoir qui a accès.
- Oublier les ACL héritées d'un dossier parent.

## À retenir

- Une ACL est attachée à la ressource.
- Les droits `rwx` Linux sont une ACL simple.
