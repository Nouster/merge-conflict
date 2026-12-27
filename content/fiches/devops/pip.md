---
mot: PIP
titre: "pip"
niveau: 1
voir_aussi: [INSTALL, MVN, PLUGIN]
docs:
  - titre: "pip.pypa.io – pip"
    url: https://pip.pypa.io/en/stable/user_guide/
defis:
  - affirmation: "Un environnement virtuel isole les paquets d'un projet."
    reponse: vrai
    explication: "Un fichier liste les versions."
    phrase: "Paquets Python."
  - affirmation: "Installer tous les paquets globalement évite les conflits."
    reponse: faux
    explication: "Sans versions fixées, le build varie."
    phrase: "Installer hors environnement virtuel mélange les projets."
---

## Définition

**pip** installe les paquets Python depuis PyPI. Un fichier liste les versions.

## Analogie

La liste de courses d'un projet.

## En pratique

```bash
python -m venv .venv
.venv/bin/pip install -r requirements.txt
```

## Pièges courants

- Installer hors environnement virtuel mélange les projets.
- Sans versions fixées, le build varie.

## À retenir

- Paquets Python.
- Avec un environnement virtuel.
