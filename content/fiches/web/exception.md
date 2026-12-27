---
mot: EXCEPTION
titre: "Exception"
niveau: 2
voir_aussi: [RETRY, LOGGER]
docs:
  - titre: "MDN – Glossaire Exception"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Exception
defis:
  - affirmation: "Attraper Exception puis ne rien faire est la meilleure façon de gérer une erreur."
    reponse: faux
    explication: "Un catch vide masque l'erreur et rend le programme difficile à diagnostiquer."
    phrase: "Attraper Exception ou Throwable sans rien faire masque les erreurs réelles."
  - affirmation: "Une checked exception doit être déclarée ou attrapée, sinon le code ne compile pas."
    reponse: vrai
    explication: "Java vérifie à la compilation les exceptions contrôlées ; les RuntimeException y échappent."
    phrase: "Une checked exception doit être déclarée ou attrapée, sinon le code ne compile pas."
---

## Définition

Une **exception** interrompt le flux normal d'un programme et remonte jusqu'à un bloc catch qui la traite.

## Analogie

Un voyant d'alarme sur le tableau de bord : le conducteur doit réagir, sinon le moteur s'arrête.

## En pratique

```text
try {
    int n = Integer.parseInt(texte);
} catch (NumberFormatException e) {
    System.out.println("Nombre invalide");
}
```

## Pièges courants

- Attraper Exception ou Throwable sans rien faire masque les erreurs réelles.
- Une checked exception doit être déclarée ou attrapée, sinon le code ne compile pas.

## À retenir

- Exception = erreur qui remonte jusqu'à un catch.
- Traiter l'erreur, ou la laisser remonter avec du contexte.
