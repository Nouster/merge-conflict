---
mot: REDOS
titre: ReDoS
niveau: 3
voir_aussi: [TIMING, EVAL]
docs:
  - titre: OWASP – Regular expression Denial of Service (ReDoS)
    url: https://owasp.org/www-community/attacks/Regular_expression_Denial_of_Service_-_ReDoS
defis:
  - affirmation: "Une expression régulière ne peut pas bloquer un serveur."
    reponse: faux
    explication: "Certaines prennent un temps exponentiel sur une entrée piégée."
    phrase: "Croire qu'une expression régulière ne peut pas bloquer un serveur : certaines prennent un temps exponentiel."
  - affirmation: "Limiter la longueur de l'entrée réduit le risque de ReDoS."
    reponse: vrai
    explication: "Le temps explose avec la longueur."
    phrase: "Limiter la longueur de l'entrée."
---

## Définition

Un **ReDoS** (Regular expression Denial of Service) exploite une expression régulière qui **s'emballe** sur une entrée piégée : avec des quantificateurs imbriqués comme `(a+)+`, le moteur essaie un nombre exponentiel de chemins, et le processeur reste bloqué à 100 %.

## Analogie

Un labyrinthe dont chaque couloir se divise en deux : à 30 embranchements, un promeneur qui essaie tous les chemins n'en sort jamais.

## En pratique

```javascript
const dangereuse = /^(a+)+$/;
const entree = "a".repeat(28) + "!";
console.time("test");
dangereuse.test(entree); // plusieurs secondes : le nombre d'essais double à chaque « a »
console.timeEnd("test");
```

## Pièges courants

- Croire qu'une expression régulière ne peut pas bloquer un serveur : certaines prennent un temps exponentiel.
- Copier une expression trouvée en ligne pour valider un e-mail sans la tester sur de longues entrées.

## À retenir

- Quantificateurs imbriqués + entrée piégée = processeur bloqué.
- Limiter la longueur de l'entrée.
- Préférer des expressions simples, ou un moteur en temps linéaire.
