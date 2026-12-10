---
mot: HOTSPOT
titre: Security Hotspot
niveau: 3
voir_aussi: [SONAR, REVUE, SEVERITE]
docs:
  - titre: SonarQube – Security Hotspots
    url: https://docs.sonarsource.com/sonarqube-server/latest/user-guide/security-hotspots/
defis:
  - affirmation: "Un Security Hotspot est forcément une faille."
    reponse: faux
    explication: "C'est du code sensible à vérifier par un humain."
    phrase: "Un hotspot est du code sensible à relire par un humain."
  - affirmation: "Après relecture, un hotspot est marqué « sûr » ou « à corriger »."
    reponse: vrai
    explication: "La décision revient à un humain."
    phrase: "Après relecture, un hotspot est marqué sûr ou à corriger."
---

## Définition

Un **Security Hotspot** est un morceau de code **sensible** pour la sécurité (cryptographie, regex, mot de passe, cookie) que SonarQube demande à un **humain** de **relire**. Ce n'est pas forcément une faille.

## Analogie

Un passage piéton près d'une école : pas forcément dangereux, mais on ralentit et on regarde.

## En Java

```java
import java.util.Random;

class Jeton {
    // Hotspot : Random n'est pas fait pour la sécurité ; pour un jeton, SecureRandom
    static long nouveau() { return new Random().nextLong(); }
}
```

## Pièges courants

- Marquer tous les hotspots « sûrs » sans les relire.
- Croire qu'un hotspot est forcément une faille.

## À retenir

- Un hotspot est du code sensible à relire par un humain.
- Après relecture, un hotspot est marqué sûr ou à corriger.
