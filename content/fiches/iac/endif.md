---
mot: ENDIF
titre: Balise endif
niveau: 2
voir_aussi: [JINJA, TEMPLATES, WHEN]
docs:
  - titre: "Documentation de Jinja – Modèles"
    url: https://jinja.palletsprojects.com/en/stable/templates/
defis:
  - affirmation: "En Jinja, l'indentation suffit à fermer un `if`."
    reponse: faux
    explication: "Il faut une balise `{% endif %}`."
    phrase: "Compter sur l'indentation comme en Python : Jinja exige `{% endif %}`."
  - affirmation: "Tout `{% if %}` se termine par `{% endif %}`."
    reponse: vrai
    explication: "La balise marque la fin du bloc conditionnel."
    phrase: "Chaque `if` a son `endif`."
---

## Définition

**`endif`** est la **balise Jinja qui ferme une condition**. Tout ce qui est entre `{% if %}` et elle dépend du test.

## Analogie

La parenthèse fermante d'une remarque : sans elle, on ne sait pas où elle finit.

## En pratique

```text
server {
{% if tls %}
  listen 443 ssl;
{% else %}
  listen 80;
{% endif %}       {# ferme la condition #}
}
```

## Pièges courants

- Compter sur l'indentation comme en Python : Jinja exige `{% endif %}`.
- Écrire `{{ endif }}` : les instructions utilisent `{% %}`.

## À retenir

- Chaque `if` a son `endif`.
- `for` se ferme avec `endfor`.
