---
mot: WAF
titre: "Pare-feu applicatif"
niveau: 3
voir_aussi: [DDOS, ACK]
docs:
  - titre: "OWASP – site officiel"
    url: https://owasp.org/
defis:
  - affirmation: "Un WAF inspecte le contenu des requêtes HTTP, pas seulement les ports."
    reponse: vrai
    explication: "Il lit le corps et les paramètres, là où se cachent les injections."
    phrase: "Croire qu'un WAF remplace un code sécurisé : il filtre, il ne corrige pas une faille."
  - affirmation: "Un WAF corrige les failles du code applicatif."
    reponse: faux
    explication: "Il filtre les requêtes ; la faille reste dans le code."
    phrase: "Confondre WAF et pare-feu réseau : le WAF lit le contenu HTTP, pas seulement les ports."
---

## Définition

Un **WAF** (web application firewall) lit le contenu des requêtes HTTP et bloque celles qui ressemblent à une attaque, comme une injection SQL ou un script inséré.

## Analogie

Un vigile qui fouille les sacs à l'entrée, et pas seulement celui qui vérifie le nom sur la liste.

## En pratique

```text
[waf] règle SQL détectée dans le paramètre id
[waf] requête bloquée (403)
```

## Pièges courants

- Croire qu'un WAF remplace un code sécurisé : il filtre, il ne corrige pas une faille.
- Confondre WAF et pare-feu réseau : le WAF lit le contenu HTTP, pas seulement les ports.

## À retenir

- Un WAF inspecte le contenu des requêtes HTTP.
- Il ne remplace pas un code qui valide ses entrées.
