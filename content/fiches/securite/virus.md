---
mot: VIRUS
titre: "Virus"
niveau: 1
voir_aussi: [MALWARE, WORM, ANTIVIRUS]
docs:
  - titre: Cybermalveillance – Virus informatique
    url: https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/virus-informatique
defis:
  - affirmation: "Un virus et un ver sont exactement la même chose."
    reponse: faux
    explication: "Le ver n'a pas besoin de fichier hôte."
    phrase: "Un virus se propage en infectant d'autres fichiers."
  - affirmation: "Ouvrir un fichier infecté peut activer le virus."
    reponse: vrai
    explication: "Son code s'exécute avec le fichier."
    phrase: "Un ver se propage seul, un virus a besoin d'un fichier hôte."
---

## Définition

Un **virus** est un programme malveillant qui **s'insère dans un fichier et se réplique quand ce fichier est exécuté**. Il a besoin d'un hôte pour se propager.

## Analogie

Un microbe qui ne se multiplie qu'à l'intérieur d'une cellule.

## En pratique

```bash
# Vérifier un fichier reçu avant de l'ouvrir
clamscan piece-jointe.docm
```

## Pièges courants

- Appeler « virus » tout logiciel malveillant.
- Penser qu'un système donné ne peut pas être infecté.

## À retenir

- Un virus se propage en infectant d'autres fichiers.
- Un ver se propage seul, un virus a besoin d'un fichier hôte.
