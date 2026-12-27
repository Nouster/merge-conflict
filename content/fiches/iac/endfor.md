---
mot: ENDFOR
titre: endfor
niveau: 2
voir_aussi: [ELSE, TEMPLATES]
docs:
  - titre: Documentation de Jinja – For
    url: https://jinja.palletsprojects.com/en/stable/templates/#for
defis:
  - affirmation: "En Jinja, l'indentation suffit à fermer une boucle for."
    reponse: faux
    explication: "Jinja ignore l'indentation : il faut la balise de fin."
    phrase: "Croire que l'indentation ferme la boucle : seule la balise endfor le fait."
  - affirmation: "Une boucle for Jinja se termine par la balise endfor."
    reponse: vrai
    explication: "Chaque bloc a sa balise de fin."
    phrase: "Une boucle ouverte se ferme avec endfor."
---

## Définition

**`endfor`** est la balise Jinja qui **ferme une boucle** `for`. Comme Jinja ignore l'indentation, c'est elle qui indique où s'arrête le bloc à répéter.

## Analogie

La parenthèse fermante d'une phrase : sans elle, on ne sait pas où s'arrête l'aparté.

## En pratique

```text
{% for h in hosts %}
server {{ h }};
{% endfor %}   {# fin du bloc répété #}
```

## Pièges courants

- Croire que l'indentation ferme la boucle : seule la balise endfor le fait.
- Écrire `end for` en deux mots : Jinja ne le reconnaît pas.

## À retenir

- Une boucle ouverte se ferme avec endfor.
- L'indentation ne compte pas.
