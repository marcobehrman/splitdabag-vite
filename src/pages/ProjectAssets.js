// src/pages/ProjectAssets.js
import React, { useEffect, useMemo, useState } from "react";
import { supabase } from "../supabase";

export default function ProjectAssets() {
  const [projects, setProjects] = useState([]);
  const [projectId, setProjectId] = useState("");
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  const selected = useMemo(() => projects.find(p => p.id === projectId), [projects, projectId]);

  async function loadProjects() {
    setLoading(true);
    const { data, error } = await supabase
      .from("projects")
      .select("id,title,tier,status")
      .order("created_at", { ascending: false });
    setLoading(false);
    if (error) return console.warn(error.message);
    setProjects(data || []);
  }

  async function loadAssets(pid) {
    if (!pid) return setRows([]);
    setLoading(true);
    const { data, error } = await supabase
      .from("project_assets")
      .select("*")
      .eq("project_id", pid)
      .order("created_at", { ascending: false });
    setLoading(false);
    if (error) return console.warn(error.message);
    setRows(data || []);
  }

  useEffect(() => { loadProjects(); }, []);
  useEffect(() => { loadAssets(projectId); }, [projectId]);

  async function addAsset(type) {
    if (!projectId) return alert("Pick a project first.");
    const url = prompt("Paste a URL (Drive link, private storage URL, etc):");
    if (!url) return;

    const { error } = await supabase.from("project_assets").insert([{
      project_id: projectId,
      type,
      url,
      notes: ""
    }]);
    if (error) return alert(error.message);
    loadAssets(projectId);
  }

  return (
    <div className="grid2">
      <div className="card">
        <div className="badge good">Assets • Artwork / Promo / Masters</div>
        <h2 className="h2" style={{ marginTop: 10 }}>Project assets</h2>
        <p className="small">
          Prototype: store links for now. Later we’ll use Supabase Storage for secure uploads.
        </p>

        <div style={{ marginTop: 12 }}>
          <div className="label">Select project</div>
          <select className="input" value={projectId} onChange={(e) => setProjectId(e.target.value)}>
            <option value="">— choose —</option>
            {projects.map(p => (
              <option key={p.id} value={p.id}>
                {p.title} • {p.tier} • {p.status}
              </option>
            ))}
          </select>
          <div className="row" style={{ marginTop: 12 }}>
            <button className="btn" onClick={() => loadProjects()}>Refresh</button>
          </div>
        </div>

        <hr className="hr" />

        <div className="row">
          <button className="btn primary" onClick={() => addAsset("artwork")}>Add artwork</button>
          <button className="btn" onClick={() => addAsset("promo")}>Add promo</button>
          <button className="btn ghost" onClick={() => addAsset("master")}>Add master</button>
        </div>

        <div className="cardSoft" style={{ marginTop: 12 }}>
          <div className="small">
            Selected: <b>{selected ? selected.title : "None"}</b>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="h2">Asset list</div>
        {loading && <div className="small">Loading…</div>}

        {!rows.length ? (
          <div className="small" style={{ marginTop: 10 }}>
            No assets yet.
          </div>
        ) : (
          <div style={{ marginTop: 10, display: "grid", gap: 10 }}>
            {rows.map(r => (
              <div key={r.id} className="cardSoft">
                <div className="badge">{r.type}</div>
                <div className="small" style={{ marginTop: 8, wordBreak: "break-word" }}>
                  {r.url}
                </div>
                {r.notes ? <div className="small" style={{ marginTop: 8 }}>{r.notes}</div> : null}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
