---
mot: TIMING
titre: Attaque temporelle
niveau: 3
voir_aussi: [REDOS, JWT]
docs:
  - titre: Node.js – crypto.timingSafeEqual
    url: https://nodejs.org/api/crypto.html#cryptotimingsafeequala-b
defis:
  - affirmation: "Comparer deux jetons avec === est sans risque."
    reponse: faux
    explication: "La comparaison s'arrête au premier caractère différent : le temps de réponse trahit le secret."
    phrase: "Comparer des jetons ou des signatures avec `===` ou `equals` : le temps de réponse trahit le secret."
  - affirmation: "Une comparaison en temps constant prend le même temps, que les jetons diffèrent au début ou à la fin."
    reponse: vrai
    explication: "C'est ce qui empêche l'attaque."
    phrase: "Comparer les secrets en temps constant."
---

## Définition

Une **attaque temporelle** (timing attack) déduit un secret du **temps de réponse**. Une comparaison ordinaire s'arrête au premier caractère différent : en mesurant des milliers de réponses, l'attaquant devine le jeton caractère par caractère.

## Analogie

Un cadenas qui fait un petit déclic à chaque bon chiffre : il suffit d'écouter pour l'ouvrir.

## En pratique

```javascript
import { timingSafeEqual } from "node:crypto";
function jetonValide(recu, attendu) {
  const a = Buffer.from(recu), b = Buffer.from(attendu);
  // Temps constant : pas d'arrêt au premier caractère différent
  return a.length === b.length && timingSafeEqual(a, b);
}
console.log(jetonValide("abc123", "abc124")); // false
```

## Pièges courants

- Comparer des jetons ou des signatures avec `===` ou `equals` : le temps de réponse trahit le secret.
- Croire que le bruit du réseau protège : en répétant les mesures, l'attaquant le fait disparaître.

## À retenir

- Le temps de réponse peut trahir un secret.
- Comparer les secrets en temps constant.
