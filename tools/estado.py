"""Estado del canal en pocas líneas (para no leer JSON enteros de gh api).
Uso:
  python tools/estado.py              workflows en marcha + últimos, issues abiertos, próximos en la cola
  python tools/estado.py run <id>     trabajos y pasos de una ejecución (solo los que no fueron bien, y el progreso)
  python tools/estado.py log <id> [n] errores de los trabajos fallidos de una ejecución + sus n últimas líneas (40)
  python tools/estado.py issue <n>    título, etiquetas, cuerpo recortado y último comentario de un issue
Si algo no cuadra, se puede consultar lo completo con gh api como siempre: esto solo resume."""
import json
import re
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parent.parent
REPO = "repos/martiroldanmunoz0-cpu/Youtube-auto"
NY, ES = ZoneInfo("America/New_York"), ZoneInfo("Europe/Madrid")
RUIDO = re.compile(r"DeprecationWarning|trace-deprecation|^hint:|Node\.js 20 is deprecated|##\[group\]|^\[command\]", re.I)
ERR = re.compile(r"error|traceback|exception|fail|fallo|aviso|warning|⚠|❌|killed|timed? ?out|no space", re.I)


def api(ruta, crudo=False):
    r = subprocess.run(["gh", "api", ruta], capture_output=True, text=True)
    if r.returncode:
        sys.exit(f"gh api {ruta} falló: {(r.stderr or r.stdout).strip()[:300]}")
    return r.stdout if crudo else json.loads(r.stdout)


def hace(iso):
    s = (datetime.now(timezone.utc) - datetime.fromisoformat(iso.replace("Z", "+00:00"))).total_seconds()
    return f"{int(s // 60)} min" if s < 3600 else f"{s / 3600:.1f} h" if s < 86400 else f"{s / 86400:.0f} d"


def dur(a, b):
    if not a or not b:
        return ""
    s = (datetime.fromisoformat(b.replace("Z", "+00:00")) - datetime.fromisoformat(a.replace("Z", "+00:00"))).total_seconds()
    return f"{int(s // 60)}m"


def icono(st, co):
    return {"in_progress": "⏳", "queued": "🕒", "waiting": "🕒"}.get(st) or {"success": "✅", "failure": "❌", "cancelled": "⛔", "skipped": "·"}.get(co, co or st)


def general():
    runs = api(f"{REPO}/actions/runs?per_page=40")["workflow_runs"]
    vivos = [r for r in runs if r["status"] != "completed"]
    print("## Workflows en marcha" + ("" if vivos else ": ninguno"))
    for r in vivos:
        print(f"{icono(r['status'], None)} {r['id']} {r['name']} · {r['display_title'][:70]} · hace {hace(r['run_started_at'] or r['created_at'])}")
    print("## Últimos terminados (sin los «skipped»)")
    for r in [r for r in runs if r["status"] == "completed" and r["conclusion"] != "skipped"][:10]:
        print(f"{icono(r['status'], r['conclusion'])} {r['id']} {r['name']} · {r['display_title'][:60]} · hace {hace(r['updated_at'])} ({dur(r['run_started_at'], r['updated_at'])})")
    iss = [i for i in api(f"{REPO}/issues?state=open&per_page=50") if "pull_request" not in i]
    print(f"## Issues abiertos: {len(iss)}")
    for i in iss:
        et = ",".join(l["name"] for l in i["labels"])
        print(f"#{i['number']} [{et}] {i['title'][:80]} · hace {hace(i['created_at'])}")
    q = json.loads((ROOT / "data" / "queue.json").read_text(encoding="utf-8"))
    ahora = datetime.now(timezone.utc)
    prox = sorted((x for x in q if x.get("publish_at") and datetime.fromisoformat(x["publish_at"].replace("Z", "+00:00")) > ahora),
                  key=lambda x: x["publish_at"])
    sin = [x["id"] for x in q if not x.get("publish_at")]
    print(f"## Cola (data/queue.json local; haz git pull antes): {len(prox)} por publicar" + (f"; sin fecha: {sin}" if sin else ""))
    for x in prox:
        t = datetime.fromisoformat(x["publish_at"].replace("Z", "+00:00"))
        print(f"{t.astimezone(NY):%a %d/%m %H:%M} NY ({t.astimezone(ES):%H:%M} ES) {x['id']} [{x.get('estado')}] {x.get('title', '')[:60]}")


def run(rid):
    r = api(f"{REPO}/actions/runs/{rid}")
    print(f"{icono(r['status'], r['conclusion'])} {r['name']} · {r['display_title'][:70]} · {r['html_url']}")
    jobs = api(f"{REPO}/actions/runs/{rid}/jobs?per_page=100")["jobs"]
    ok = [j for j in jobs if j["conclusion"] == "success"]
    print(f"Trabajos: {len(jobs)} · bien {len(ok)} · en marcha {sum(j['status'] != 'completed' for j in jobs)}")
    for j in jobs:
        if j["conclusion"] == "success":
            continue
        print(f"{icono(j['status'], j['conclusion'])} {j['id']} {j['name']} {dur(j['started_at'], j['completed_at'])}")
        for s in j.get("steps", []):
            if s["conclusion"] not in ("success", "skipped") or s["status"] != "completed":
                print(f"   {icono(s['status'], s['conclusion'])} paso {s['number']}: {s['name']}")


def log(rid, n=40):
    jobs = api(f"{REPO}/actions/runs/{rid}/jobs?per_page=100")["jobs"]
    malos = [j for j in jobs if j["conclusion"] not in ("success", "skipped", None)] or [j for j in jobs if j["status"] != "completed"]
    if not malos:
        print("Ningún trabajo fallido ni en marcha.")
    for j in malos:
        lin = [re.sub(r"^\S+Z ", "", l) for l in api(f"{REPO}/actions/jobs/{j['id']}/logs", crudo=True).splitlines()]
        print(f"===== {j['name']} ({j['conclusion'] or j['status']}) · {len(lin)} líneas")
        fin = next((k for k, l in enumerate(lin) if "Post job cleanup" in l or l.startswith("##[group]Post ")), len(lin))
        lin = lin[:fin]  # sin la limpieza final de git, que no aporta nada
        errs = [f"{k}: {l[:220]}" for k, l in enumerate(lin) if ERR.search(l) and not RUIDO.search(l)]
        if errs:
            print(f"-- líneas con error/aviso ({len(errs)}, máx. 25):")
            print("\n".join(dict.fromkeys(errs[:25])))
        e = next((k for k, l in enumerate(lin) if "##[error]" in l), None)
        trozo = lin[max(0, e - n + 1):e + 1] if e is not None else lin[-n:]
        print(f"-- {len(trozo)} líneas {'hasta el primer ##[error]' if e is not None else 'finales'}:")
        print("\n".join(l[:220] for l in trozo if not RUIDO.search(l)))


def issue(n):
    i = api(f"{REPO}/issues/{n}")
    print(f"#{n} [{i['state']}] [{','.join(l['name'] for l in i['labels'])}] {i['title']}")
    print((i.get("body") or "")[:1500])
    cs = api(f"{REPO}/issues/{n}/comments?per_page=100")
    if cs:
        print(f"-- {len(cs)} comentarios; último (hace {hace(cs[-1]['created_at'])}):\n{cs[-1]['body'][:800]}")


if __name__ == "__main__":
    a = sys.argv[1:]
    if not a:
        general()
    elif a[0] == "run":
        run(a[1])
    elif a[0] == "log":
        log(a[1], int(a[2]) if len(a) > 2 else 40)
    elif a[0] == "issue":
        issue(a[1])
    else:
        sys.exit(__doc__)
