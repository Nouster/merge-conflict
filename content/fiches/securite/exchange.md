---
mot: EXCHANGE
titre: Échange de clés
niveau: 2
voir_aussi: [SYMMETRIC, TLS, PUBLICKEY]
docs:
  - titre: Wikipédia – Échange de clés Diffie-Hellman
    url: https://fr.wikipedia.org/wiki/%C3%89change_de_cl%C3%A9s_Diffie-Hellman
defis:
  - affirmation: "Un échange Diffie-Hellman envoie la clé secrète sur le réseau."
    reponse: faux
    explication: "Le secret n'est jamais transmis."
    phrase: "Le secret commun n'est jamais transmis."
  - affirmation: "Avec un échange de clés éphémères, une clé volée plus tard ne déchiffre pas le passé."
    reponse: vrai
    explication: "Confidentialité persistante."
    phrase: "Des clés éphémères protègent les échanges passés."
---

## Définition

Un **échange de clés** permet à deux parties de s'accorder sur un **secret commun** sans jamais l'envoyer (ECDHE dans TLS). En OAuth, le **code exchange** est une autre étape : le serveur de l'application troque le code d'autorisation contre des jetons.

## Analogie

Mélanger chacun sa couleur secrète à une couleur commune, échanger les mélanges, puis ajouter de nouveau sa couleur : les deux obtiennent la même teinte.

## En pratique

```bash
# Voir l'échange de clés négocié par un serveur
openssl s_client -connect exemple.fr:443 -brief </dev/null 2>&1 | grep -i "peer temp key"
```

## Pièges courants

- Garder des clés d'échange fixes au lieu d'éphémères.
- Faire un échange de clés sans authentifier l'autre partie : un intermédiaire peut s'interposer.

## À retenir

- Le secret commun n'est jamais transmis.
- Des clés éphémères protègent les échanges passés.
