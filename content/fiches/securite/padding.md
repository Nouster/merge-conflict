---
mot: PADDING
titre: Remplissage (padding)
niveau: 2
voir_aussi: [ECB, GCM, AES]
docs:
  - titre: Wikipédia – Attaque par oracle de remplissage
    url: https://fr.wikipedia.org/wiki/Attaque_par_oracle_de_remplissage
defis:
  - affirmation: "Le padding n'a aucun lien avec la sécurité."
    reponse: faux
    explication: "Ses erreurs ont permis des attaques."
    phrase: "Les erreurs de padding ont permis des attaques par oracle."
  - affirmation: "Avec GCM, on n'a pas besoin de padding."
    reponse: vrai
    explication: "Il chiffre octet par octet."
    phrase: "GCM n'a pas besoin de padding."
---

## Définition

Le **padding** (remplissage) ajoute des octets pour compléter le **dernier bloc** avant un chiffrement par blocs (PKCS#7 en est un). Si un serveur répond différemment quand le padding est faux, un attaquant peut **déchiffrer** les données petit à petit : c'est l'attaque par **oracle de remplissage**. Les modes comme GCM n'en ont pas besoin.

## Analogie

Les cales de carton dans un colis : elles remplissent le vide, mais mal posées, elles trahissent la forme de l'objet.

## En Java

```java
import javax.crypto.Cipher;

class Exemple {
    static Cipher sansPadding() throws Exception {
        return Cipher.getInstance("AES/GCM/NoPadding");   // GCM n'a pas besoin de remplissage
    }
}
```

## Pièges courants

- Renvoyer un message d'erreur différent selon que le padding ou le contenu est faux.
- Inventer son propre schéma de remplissage.

## À retenir

- Les erreurs de padding ont permis des attaques par oracle.
- GCM n'a pas besoin de padding.
