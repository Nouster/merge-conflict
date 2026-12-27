---
mot: CHOWN
titre: chown
niveau: 1
voir_aussi: [OWNER, SUDO, LINUX]
docs:
  - titre: Manuel Linux – chown(1)
    url: https://man7.org/linux/man-pages/man1/chown.1.html
defis:
  - affirmation: "chown modifie les permissions de lecture et d'écriture."
    reponse: faux
    explication: "C'est chmod ; chown change le propriétaire et le groupe."
    phrase: "Confondre chown (à qui) et chmod (quels droits)."
  - affirmation: "chown peut changer le propriétaire et le groupe en une commande."
    reponse: vrai
    explication: "La forme est utilisateur:groupe."
    phrase: "chown user:groupe fait les deux."
---

## Définition

**chown** (*change owner*) change le **propriétaire** d'un fichier, et au besoin son groupe.

## Analogie

Changer le nom inscrit sur la boîte aux lettres.

## En pratique

```bash
sudo chown -R www-data:www-data /srv/app
```

## Pièges courants

- Confondre chown (à qui) et chmod (quels droits).
- Lancer `chown -R` sur un mauvais dossier, comme `/`.

## À retenir

- chown user:groupe fait les deux.
- `chmod` : droits.
