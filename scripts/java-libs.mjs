#!/usr/bin/env node
// Bibliothèques Java des exemples de la branche Tests (compilation seulement), téléchargées depuis Maven Central.
// Usage : npm run java-libs   (somme SHA-1 vérifiée avec celle publiée par Maven Central)
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const LIB_DIR = ".cache/java-libs";
const mvn = (group, artifact, version) => ({
  url: `https://repo1.maven.org/maven2/${group.replaceAll(".", "/")}/${artifact}/${version}/${artifact}-${version}.jar`,
  file: `${artifact}-${version}.jar`,
});
export const JARS = [
  mvn("org.junit.jupiter", "junit-jupiter-api", "5.11.4"),
  mvn("org.junit.jupiter", "junit-jupiter-params", "5.11.4"),
  mvn("org.junit.platform", "junit-platform-commons", "1.11.4"),
  mvn("org.opentest4j", "opentest4j", "1.3.0"),
  mvn("org.apiguardian", "apiguardian-api", "1.1.2"),
  mvn("org.mockito", "mockito-core", "5.14.2"),
  mvn("org.mockito", "mockito-junit-jupiter", "5.14.2"),
  mvn("org.assertj", "assertj-core", "3.26.3"),
  // Branche Spring Boot : annotations et interfaces des exemples (compilation seulement)
  mvn("org.springframework", "spring-core", "6.2.1"),
  mvn("org.springframework", "spring-beans", "6.2.1"),
  mvn("org.springframework", "spring-context", "6.2.1"),
  mvn("org.springframework", "spring-web", "6.2.1"),
  mvn("org.springframework.boot", "spring-boot", "3.4.1"),
  mvn("org.springframework.boot", "spring-boot-autoconfigure", "3.4.1"),
  mvn("org.springframework.data", "spring-data-commons", "3.4.1"),
  mvn("org.springframework.data", "spring-data-jpa", "3.4.1"),
  mvn("jakarta.persistence", "jakarta.persistence-api", "3.1.0"),
];

if (import.meta.url === `file://${process.argv[1]}`) {
  const root = new URL("..", import.meta.url).pathname;
  const dir = join(root, LIB_DIR);
  mkdirSync(dir, { recursive: true });
  for (const { url, file } of JARS) {
    const path = join(dir, file);
    if (existsSync(path)) continue;
    const [jar, sha1] = await Promise.all([fetch(url), fetch(url + ".sha1")]);
    if (!jar.ok || !sha1.ok) throw new Error(`téléchargement impossible : ${url} (${jar.status})`);
    const bytes = Buffer.from(await jar.arrayBuffer());
    const expected = (await sha1.text()).trim().split(/\s+/)[0];
    const got = createHash("sha1").update(bytes).digest("hex");
    if (got !== expected) throw new Error(`somme SHA-1 incorrecte pour ${file}`);
    writeFileSync(path, bytes);
    console.log(`✓ ${file}`);
  }
}
