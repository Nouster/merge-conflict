---
mot: ECB
titre: Mode ECB
niveau: 2
voir_aussi: [GCM, AES, PADDING]
docs:
  - titre: NIST – SP 800-38A
    url: https://csrc.nist.gov/pubs/sp/800/38/a/final
defis:
  - affirmation: "ECB est sûr tant que la clé est longue."
    reponse: faux
    explication: "Le problème vient du mode, pas de la clé."
    phrase: "En ECB, deux blocs identiques donnent le même résultat."
  - affirmation: "En ECB, deux blocs identiques donnent le même résultat chiffré."
    reponse: vrai
    explication: "Les motifs restent visibles."
    phrase: "`Cipher.getInstance(\"AES\")` choisit ECB en Java : on précise toujours le mode."
---

## Définition

**ECB** (Electronic Codebook) chiffre chaque bloc **séparément**, avec la même clé : deux blocs identiques donnent **le même bloc chiffré**. Les **motifs** du texte restent visibles, comme la silhouette de Tux dans l'image chiffrée célèbre. C'est le mode par défaut de `Cipher.getInstance("AES")` en Java : à éviter.

## Analogie

Un code où chaque lettre est toujours remplacée par le même symbole : on devine vite les mots fréquents.

## En Java

```java
import javax.crypto.Cipher;

class Exemple {
    static Cipher mauvais() throws Exception {
        return Cipher.getInstance("AES");   // en Java, cela veut dire AES/ECB/PKCS5Padding : à éviter
    }
}
```

## Pièges courants

- Écrire `Cipher.getInstance("AES")` sans préciser le mode.
- Croire qu'une clé plus longue corrige ECB.

## À retenir

- En ECB, deux blocs identiques donnent le même résultat.
- `Cipher.getInstance("AES")` choisit ECB en Java : on précise toujours le mode.
