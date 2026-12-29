---
mot: SCP
titre: SCP
niveau: 1
voir_aussi: []
docs:
- titre: man.openbsd.org
  url: https://man.openbsd.org/scp
defis:
- affirmation: Copie chiffrée par SSH.
  reponse: vrai
  explication: scp copie des fichiers entre machines par une connexion SSH chiffrée..
  phrase: Copie chiffrée par SSH.
- affirmation: 'Bonne idée : déployer à la main avec scp.'
  reponse: faux
  explication: Personne ne sait quelle version tourne.
  phrase: 'Déployer à la main avec scp : personne ne sait quelle version tourne.'
---

## Définition

**scp** copie des fichiers entre machines par une connexion SSH chiffrée.

## Analogie

Un coursier qui passe par la porte blindée déjà installée.

## En pratique

```bash
scp app.jar deploy@srv:/opt/app/ # copie vers le serveur
```

## Pièges courants

- Déployer à la main avec scp : personne ne sait quelle version tourne.
- Oublier le `:` après l'hôte : on crée un fichier local.

## À retenir

- Copie chiffrée par SSH.
- `hote:chemin` désigne le distant.
