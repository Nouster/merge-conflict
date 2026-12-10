---
mot: BANNIERE
titre: Bannière de service
niveau: 3
voir_aussi: [DEBOGAGE, SURFACE, DURCISSEMENT]
docs:
  - titre: OWASP – Fingerprint Web Server
    url: https://owasp.org/www-project-web-security-testing-guide/latest/4-Web_Application_Security_Testing/01-Information_Gathering/02-Fingerprint_Web_Server
defis:
  - affirmation: "Masquer la bannière corrige les failles de la version."
    reponse: faux
    explication: "Elle retarde seulement le repérage."
    phrase: "Masquer la bannière retarde le repérage, sans corriger."
  - affirmation: "Un robot cherche les versions vulnérables à partir des bannières."
    reponse: vrai
    explication: "À grande échelle."
    phrase: "Les robots ciblent les versions vulnérables à partir des bannières."
---

## Définition

Une **bannière** est le message par lequel un service **annonce** son logiciel et sa **version** : `Server: Apache/2.4.29`, l'accueil d'un serveur SSH. Les robots des attaquants les lisent pour cibler les versions vulnérables. La masquer **retarde** le repérage, mais seule la mise à jour corrige.

## Analogie

Un panneau « serrure modèle 2009 » sur la porte : utile au cambrioleur.

## En pratique

```bash
curl -sI https://exemple.fr | grep -i "^server:"
# Server: Apache/2.4.29 (Ubuntu)   → version à masquer, et surtout à mettre à jour
```

## Pièges courants

- Croire que masquer la version dispense de mettre à jour.
- Laisser la version exacte dans chaque page d'erreur.

## À retenir

- Masquer la bannière retarde le repérage, sans corriger.
- Les robots ciblent les versions vulnérables à partir des bannières.
