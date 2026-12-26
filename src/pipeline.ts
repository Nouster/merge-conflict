// #619 La ligne qui remplace « 0/14 mots » : elle avance à chaque mot trouvé.
import { h } from "./dom";
import { reducedMotion } from "./fx";
import { pipeMarks, pipeStates } from "./pipecore";

export function pipeline(total: number) {
  const fill = h("i", {});
  const light = h("u", {});
  const jobs = pipeMarks(total).map((at, i) => h("span", { class: "job", style: `--at: ${at / total}; --i: ${i}`, "aria-hidden": "true" }));
  const el = h(
    "div",
    { class: "pipe", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": String(total) },
    h("div", { class: "ln", "aria-hidden": "true" }, fill, light),
    ...jobs,
  );
  let shown = 0;
  /** `animate` : faux à l'ouverture et à la reprise, les états changent sans effet. */
  const set = (found: number, animate: boolean) => {
    const moving = animate && found > shown && !reducedMotion();
    shown = found;
    el.classList.toggle("still", !moving);
    el.setAttribute("aria-label", `${found} mots sur ${total}`);
    el.setAttribute("aria-valuenow", String(found));
    fill.style.width = `${(100 * found) / total}%`;
    pipeStates(found, total).forEach((state, i) => {
      const job = jobs[i];
      const reached = state === "ok" && !job.classList.contains("ok");
      job.classList.toggle("ok", state === "ok");
      job.classList.toggle("run", state === "run");
      job.classList.toggle("pop", moving && reached && found < total);
      job.classList.toggle("end", moving && found === total);
      job.textContent = state === "ok" ? "✓" : "";
    });
    light.classList.toggle("go", moving && found === total);
  };
  set(0, false);
  return { el, set };
}
