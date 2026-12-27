---
mot: DEFENSE
titre: "Défense en profondeur"
niveau: 3
voir_aussi: [WAF, FIREWALL, MITIGATION, HARDENING]
docs:
  - titre: "NIST – Defense in depth"
    url: https://csrc.nist.gov/glossary/term/defense_in_depth
defis:
  - affirmation: "Un bon pare-feu suffit à lui seul."
    reponse: faux
    explication: "Toute protection peut échouer."
    phrase: "On superpose plusieurs défenses."
  - affirmation: "La défense en profondeur superpose plusieurs protections."
    reponse: vrai
    explication: "Si une couche cède, la suivante retient."
    phrase: "Plusieurs couches valent mieux qu'une."
---

## Définition

La **défense en profondeur** consiste à **superposer des protections indépendantes** : réseau, application, données, surveillance. Si l'une cède, les autres limitent les dégâts.

## Analogie

Un château : douves, muraille, puis donjon. Franchir les douves ne suffit pas.

## En pratique

```bash
iptables -A INPUT -m state --state ESTABLISHED,RELATED -j ACCEPT
iptables -A INPUT -p tcp --dport 443 -j ACCEPT   # couche réseau
iptables -P INPUT DROP                           # tout le reste est refusé
# puis : validation des entrées, droits limités, journaux surveillés
```

## Pièges courants

- Empiler des outils sans les surveiller.
- Se reposer sur la seule protection du périmètre.

## À retenir

- On superpose plusieurs défenses.
- Plusieurs couches valent mieux qu'une.
- Plusieurs couches indépendantes.
