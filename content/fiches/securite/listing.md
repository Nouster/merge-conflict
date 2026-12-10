---
mot: LISTING
titre: Listing de répertoire
niveau: 3
voir_aussi: [DURCISSEMENT, SURFACE, BANNIERE]
docs:
  - titre: OWASP – Testing Directory Traversal
    url: https://owasp.org/www-project-web-security-testing-guide/latest/4-Web_Application_Security_Testing/02-Configuration_and_Deployment_Management_Testing/04-Review_Old_Backup_and_Unreferenced_Files_for_Sensitive_Information
defis:
  - affirmation: "Un fichier non lié depuis le site ne peut pas être trouvé."
    reponse: faux
    explication: "Le listing de répertoire l'affiche."
    phrase: "Un fichier non lié peut être trouvé par le listing."
  - affirmation: "On désactive l'index automatique des dossiers sur un serveur web."
    reponse: vrai
    explication: "`autoindex off`."
    phrase: "On désactive l'index automatique des dossiers."
---

## Définition

Le **listing de répertoire** est la page qu'un serveur web génère quand un dossier n'a pas de fichier d'index : la **liste de tous les fichiers**. On y trouve des sauvegardes `.bak`, des `.env` ou des exports oubliés. On le **désactive**.

## Analogie

Une vitrine qui montre aussi l'arrière-boutique et ses cartons.

## En pratique

```bash
# Nginx : pas d'index automatique des dossiers
grep -rn "autoindex" /etc/nginx/ || echo "autoindex absent : désactivé par défaut"
```

## Pièges courants

- Laisser l'index automatique activé sur un dossier d'envois.
- Croire qu'un fichier non lié est caché.

## À retenir

- Un fichier non lié peut être trouvé par le listing.
- On désactive l'index automatique des dossiers.
