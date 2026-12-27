import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import Markdown from "react-markdown";
import {
  Search,
  Settings,
  Network,
  SquarePen,
  Star,
  History,
  Plus,
  Minus,
  LocateFixed,
  Orbit,
  Layers,
  Scan,
  X,
  Trash2,
  BookOpen,
  Pencil,
  Link2,
  ArrowLeft,
  Check,
  Download,
  Upload,
  FileText,
  ChevronRight,
} from "lucide-react";
import { books, demo, fresh, Note, related, words } from "./data";
import { Graph } from "./Graph";
import logo from "./brand/horizontal-graphite.svg";
import icon from "./brand/favicon.svg";
import "./style.css";
document.head.insertAdjacentHTML(
  "beforeend",
  '<link rel="icon" href="' + icon + '">',
);
function Btn({
  name,
  action,
  children,
}: {
  name: string;
  action: () => void;
  children: React.ReactNode;
}) {
  return (
    <button aria-label={name} title={name} onClick={action}>
      {children}
    </button>
  );
}
const modes = ["Universe", "Workspace", "Focus"];
const title = (n: Note) => n.title.trim() || "Sans titre";
function App() {
  const [book, setBook] = useState(localStorage.getItem("active") || "Démo"),
    [notes, setNotes] = useState<Note[]>([]),
    [ready, setReady] = useState(false),
    [status, setStatus] = useState("");
  const [mode, M] = useState(0),
    [id, I] = useState(""),
    [panel, P] = useState(""),
    [query, Q] = useState(""),
    [read, R] = useState(false);
  const [dark, D] = useState(localStorage.theme === "dark"),
    [reduce, A] = useState(
      localStorage.motion
        ? localStorage.motion === "off"
        : matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  const camera = useRef({ zoom: 1, reset: 0 }).current,
    editor = useRef<HTMLTextAreaElement>(null),
    saved = useRef(0);
  const current = notes.find((n) => n.id === id),
    n = current || notes[0],
    list = notes.slice().sort((a, b) => b.updated - a.updated);
  const count = notes.reduce((s, a) => s + a.links.length, 0);
  const near = n ? related(notes, n) : [];
  const norm = (s: string) =>
    s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
  const results = list
    .filter(
      (a) =>
        (panel !== "Favoris" || a.star) &&
        (panel !== "Relier une note" || (a !== n && !near.includes(a))) &&
        norm(a.title + " " + a.body).includes(norm(query)),
    )
    .sort(
      (a, b) =>
        Number(norm(b.title).includes(norm(query))) -
        Number(norm(a.title).includes(norm(query))),
    );
  function save(next: Note[]) {
    const rev = ++saved.current;
    setNotes(next);
    setStatus("Enregistrement…");
    books
      .put({ id: book, notes: next })
      .then(() => {
        if (rev === saved.current) setStatus("Enregistré sur cet appareil");
      })
      .catch(() => {
        if (rev === saved.current)
          setStatus("Échec de sauvegarde · exporte tes notes");
      });
  }
  function menu(s = "") {
    if (!ready) return;
    P(s);
    Q("");
  }
  function reset() {
    camera.zoom = 1;
    camera.reset++;
  }
  function switchBook(b: string) {
    setReady(false);
    setStatus("");
    M(0);
    I("");
    menu();
    reset();
    localStorage.active = b;
    setBook(b);
  }
  useEffect(() => {
    let alive = true;
    books
      .get(book)
      .then((data) => {
        if (!alive) return;
        const next = data?.notes ?? (book === "Démo" ? demo() : []);
        setNotes(next);
        I(next.find((a) => a.id === "0")?.id ?? next[0]?.id ?? "");
        setReady(true);
        setStatus(data ? "Enregistré sur cet appareil" : "Carnet local");
      })
      .catch(() =>
        setStatus(
          "Stockage indisponible. Autorise IndexedDB dans ton navigateur.",
        ),
      );
    return () => {
      alive = false;
    };
  }, [book]);
  function open(a: Note, m = 1) {
    I(a.id);
    M(m);
    menu();
    R(false);
    if (!mode) reset();
  }
  function add() {
    if (!ready) return;
    const a = fresh(crypto.randomUUID(), [
      Math.random() * 430 - 215,
      Math.random() * 330 - 165,
      Math.random() * 180 - 90,
    ]);
    if (!notes.length) a.pos = [0, 0, 0];
    save([a, ...notes]);
    open(a);
    setTimeout(
      () => document.querySelector<HTMLInputElement>(".title")?.focus(),
      60,
    );
  }
  function patch(a: Note, changes: Partial<Note>) {
    save(
      notes.map((b) =>
        a === b ? { ...b, ...changes, updated: Date.now() } : b,
      ),
    );
  }
  function toggle(a: Note) {
    save(
      notes.map((b) =>
        b === n
          ? {
              ...n,
              links: near.includes(a)
                ? n.links.filter((k) => k !== a.id)
                : [...n.links, a.id],
            }
          : b === a
            ? { ...a, links: a.links.filter((k) => k !== n.id) }
            : b,
      ),
    );
    menu();
  }
  function remove() {
    if (!confirm("Supprimer « " + title(n) + " » et ses liens de ce carnet ?"))
      return;
    const next = notes
      .filter((a) => a !== n)
      .map((a) => ({ ...a, links: a.links.filter((k) => k !== n.id) }));
    save(next);
    I(next[0]?.id || "");
    M(0);
    reset();
  }
  function go(i: number) {
    if (!ready) return;
    if (i === 0) {
      M(0);
      menu();
      reset();
    } else if (n) open(n, i);
    else add();
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        menu("Recherche");
      }
      if (e.key === "Escape") {
        if (panel) menu();
        else if (mode) go(mode - 1);
        else I("");
      }
      if (e.code === "Space" && !mode && !panel && e.target === document.body) {
        e.preventDefault();
        reset();
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });
  function backup() {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob([JSON.stringify(notes, null, 2)], { type: "application/json" }),
    );
    a.download = "MindWeave-" + book + ".json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
  async function restore(file: File) {
    try {
      const arr: Note[] = JSON.parse(await file.text());
      if (
        !Array.isArray(arr) ||
        new Set(arr.map((a) => a.id)).size !== arr.length ||
        !arr.every(
          (a) =>
            typeof a.id === "string" &&
            a.id &&
            typeof a.body === "string" &&
            typeof a.title === "string" &&
            Array.isArray(a.pos) &&
            a.pos.length === 3 &&
            a.pos.every(Number.isFinite) &&
            [a.links, a.hidden].every(
              (xs) =>
                Array.isArray(xs) && xs.every((x) => typeof x === "string"),
            ) &&
            Number.isFinite(a.updated) &&
            typeof a.star === "boolean",
        )
      )
        throw Error();
      if (
        confirm(
          "Remplacer le carnet " +
            book +
            " par les " +
            arr.length +
            " notes du fichier ?",
        )
      ) {
        save(arr);
        I(arr[0]?.id || "");
        go(0);
      }
    } catch {
      alert("Fichier MindWeave non valide.");
    }
  }
  const keys = n ? words(n.title + " " + n.body) : new Set<string>();
  const hints =
    mode === 1 && n
      ? notes
          .filter(
            (a) => a !== n && !near.includes(a) && !n.hidden.includes(a.id),
          )
          .map((a) => ({
            a,
            match: [...words(a.title + " " + a.body)].filter((w) =>
              keys.has(w),
            ),
          }))
          .filter((h) => h.match.length)
          .sort((a, b) => b.match.length - a.match.length)
          .slice(0, 2)
      : [];
  const outline = n ? [...n.body.matchAll(/^#{1,4} (.+)$/gm)] : [];
  function row(a: Note) {
    return (
      <button
        key={a.id}
        className={"row " + (a === current ? "chosen" : "")}
        onClick={() => (panel === "Relier une note" ? toggle(a) : open(a))}
      >
        {a.star ? <Star size={16} /> : <FileText size={16} />}
        <span>{title(a)}</span>
        <ChevronRight size={14} />
      </button>
    );
  }
  return (
    <main
      className={
        "mode" + mode + (dark ? " dark" : "") + (reduce ? " reduce" : "")
      }
    >
      {ready && mode !== 2 && (
        <Graph
          notes={notes}
          selected={current}
          choose={(a) => I(a?.id || "")}
          open={(a) => open(a)}
          add={add}
          dark={dark}
          reduced={reduce}
          workspace={!!mode}
          camera={camera}
        />
      )}
      <header>
        <button onClick={() => go(0)}>
          <img src={logo} alt="MindWeave" />
        </button>
        {mode !== 2 && (
          <button className="search glass" onClick={() => menu("Recherche")}>
            <Search />
            <span>Rechercher une note</span>
            <kbd>{navigator.platform.includes("Mac") ? "⌘" : "Ctrl"} K</kbd>
          </button>
        )}
        <div className="actions">
          <Btn name="Paramètres" action={() => menu("Paramètres")}>
            <Settings />
          </Btn>
          <button
            className="avatar"
            title="Mes carnets"
            aria-label="Mes carnets"
            onClick={() => menu("Mes carnets")}
          >
            A
          </button>
        </div>
      </header>
      {!ready ? (
        <div className="empty">{status || "Ouverture du carnet…"}</div>
      ) : (
        <>
          {!mode && (
            <>
              <aside className="glass">
                <Btn
                  name="Toutes les notes"
                  action={() => menu("Toutes les notes")}
                >
                  <Network />
                </Btn>
                <Btn name="Écrire une note" action={add}>
                  <SquarePen />
                </Btn>
                <Btn name="Favoris" action={() => menu("Favoris")}>
                  <Star />
                </Btn>
                <Btn
                  name="Modifications récentes"
                  action={() => menu("Modifications récentes")}
                >
                  <History />
                </Btn>
              </aside>
              <div className="stats">
                {notes.length} note{notes.length > 1 ? "s" : ""}　·　{count}{" "}
                connexion{count > 1 ? "s" : ""}
              </div>
              {!notes.length && (
                <div className="empty">
                  <h2>Ta première idée</h2>
                  <button className="primary" onClick={add}>
                    <Plus />
                    Créer une note
                  </button>
                </div>
              )}
            </>
          )}
          {mode !== 2 && (
            <section className="controls">
              <button
                className="plus"
                aria-label="Nouvelle note"
                title="Nouvelle note"
                onClick={add}
              >
                <Plus />
              </button>
              <div className="glass">
                <Btn
                  name="Zoom avant"
                  action={() => (camera.zoom = Math.min(6, camera.zoom * 1.25))}
                >
                  <Plus />
                </Btn>
                <Btn
                  name="Zoom arrière"
                  action={() =>
                    (camera.zoom = Math.max(0.35, camera.zoom / 1.25))
                  }
                >
                  <Minus />
                </Btn>
                <Btn name="Recentrer" action={reset}>
                  <LocateFixed />
                </Btn>
              </div>
            </section>
          )}
          {mode > 0 && n && (
            <article key={mode}>
              {mode === 1 && (
                <section className="library">
                  <h3>
                    {book}
                    <Btn name="Nouvelle note" action={add}>
                      <Plus />
                    </Btn>
                  </h3>
                  {list.map(row)}
                </section>
              )}
              <section className="editor">
                <div className="tools">
                  <Btn name="Retour" action={() => go(mode - 1)}>
                    <ArrowLeft />
                  </Btn>
                  <small>{book}</small>
                  <i />
                  <Btn name="Favori" action={() => patch(n, { star: !n.star })}>
                    <Star fill={n.star ? "currentColor" : "none"} />
                  </Btn>
                  <Btn
                    name="Relier une note"
                    action={() => menu("Relier une note")}
                  >
                    <Link2 />
                  </Btn>
                  <Btn
                    name={read ? "Modifier" : "Aperçu Markdown"}
                    action={() => R(!read)}
                  >
                    {read ? <Pencil /> : <BookOpen />}
                  </Btn>
                  <Btn name="Supprimer" action={remove}>
                    <Trash2 />
                  </Btn>
                </div>
                <div className="paper" key={n.id}>
                  <input
                    className="title"
                    placeholder="Sans titre"
                    value={n.title}
                    onChange={(e) => patch(n, { title: e.target.value })}
                  />
                  {outline.length > 0 && !read && (
                    <details>
                      <summary>Sommaire · {outline.length}</summary>
                      {outline.map((a) => (
                        <button
                          key={a.index}
                          onClick={() => {
                            editor.current?.focus();
                            editor.current?.setSelectionRange(
                              a.index!,
                              a.index! + a[0].length,
                            );
                          }}
                        >
                          {a[1]}
                        </button>
                      ))}
                    </details>
                  )}
                  {read ? (
                    <div className="markdown">
                      <Markdown components={{ img: () => null }}>
                        {n.body}
                      </Markdown>
                    </div>
                  ) : (
                    <textarea
                      ref={editor}
                      placeholder="Écris une idée… Utilise ## pour créer une section."
                      value={n.body}
                      onChange={(e) => patch(n, { body: e.target.value })}
                    />
                  )}
                  {mode === 1 && (
                    <>
                      <h4>Connexions · {near.length}</h4>
                      <div className="links">
                        {near.map((a) => (
                          <span key={a.id}>
                            <button onClick={() => open(a)}>{title(a)}</button>
                            <Btn
                              name={"Délier " + title(a)}
                              action={() => toggle(a)}
                            >
                              <X size={13} />
                            </Btn>
                          </span>
                        ))}
                        <button onClick={() => menu("Relier une note")}>
                          + Relier
                        </button>
                      </div>
                      {hints.length > 0 && <h4>Suggestions locales</h4>}
                      {hints.map(({ a, match }) => (
                        <div className="suggest" key={a.id}>
                          <div>
                            {title(a)}
                            <small>
                              En commun · {match.slice(0, 3).join(", ")}
                            </small>
                          </div>
                          <Btn name="Accepter" action={() => toggle(a)}>
                            <Check />
                          </Btn>
                          <Btn
                            name="Ignorer"
                            action={() =>
                              patch(n, { hidden: [...n.hidden, a.id] })
                            }
                          >
                            <X />
                          </Btn>
                        </div>
                      ))}
                    </>
                  )}
                </div>
                <small className="status">
                  {status} · {n.body.match(/\S+/g)?.length || 0} mots
                </small>
              </section>
            </article>
          )}
          <nav className="glass">
            {[Orbit, Layers, Scan].map((Icon, i) => (
              <button
                key={i}
                className={mode === i ? "on" : ""}
                onClick={() => go(i)}
              >
                <Icon />
                {modes[i]}
              </button>
            ))}
          </nav>
          {panel && (
            <div
              className="veil"
              onMouseDown={(e) => {
                if (e.target === e.currentTarget) menu();
              }}
            >
              <section className="dialog" role="dialog" aria-label={panel}>
                <h3>
                  {panel}
                  <Btn name="Fermer" action={() => menu()}>
                    <X />
                  </Btn>
                </h3>
                {panel === "Paramètres" || panel === "Mes carnets" ? (
                  <>
                    <p>
                      Les notes restent dans ce navigateur. Exporte une copie
                      avant de changer d’appareil ou d’effacer les données du
                      site.
                    </p>
                    {["Démo", "Personnel"].map((b) => (
                      <button
                        key={b}
                        className="row"
                        onClick={() => (book === b ? menu() : switchBook(b))}
                      >
                        Carnet {b.toLowerCase()} {book === b && <Check />}
                      </button>
                    ))}
                    <hr />
                    <button className="row" onClick={backup}>
                      <Download />
                      Exporter ce carnet en JSON
                    </button>
                    <label className="row">
                      <Upload />
                      Restaurer un carnet JSON
                      <input
                        hidden
                        type="file"
                        accept=".json"
                        onChange={(e) => {
                          if (e.target.files?.[0]) restore(e.target.files[0]);
                        }}
                      />
                    </label>
                    <hr />
                    <label className="row">
                      <input
                        type="checkbox"
                        checked={dark}
                        onChange={() => {
                          localStorage.theme = dark ? "light" : "dark";
                          D(!dark);
                        }}
                      />
                      Thème sombre
                    </label>
                    <label className="row">
                      <input
                        type="checkbox"
                        checked={reduce}
                        onChange={() => {
                          localStorage.motion = reduce ? "on" : "off";
                          A(!reduce);
                        }}
                      />
                      Réduire les animations
                    </label>
                    <p>
                      Glisse pour tourner, utilise Maj + glisser pour déplacer
                      la vue et la molette pour zoomer. Sélectionne un point
                      puis ouvre son aperçu.
                    </p>
                  </>
                ) : (
                  <>
                    <input
                      className="filter"
                      autoFocus
                      placeholder="Titre ou contenu…"
                      value={query}
                      onChange={(e) => Q(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && results.length) {
                          if (panel === "Relier une note") toggle(results[0]);
                          else open(results[0]);
                        }
                      }}
                    />
                    {results.length ? (
                      results.map(row)
                    ) : (
                      <p>Aucune note trouvée.</p>
                    )}
                  </>
                )}
              </section>
            </div>
          )}
        </>
      )}
    </main>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
